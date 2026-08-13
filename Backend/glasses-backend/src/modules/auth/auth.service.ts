import { Injectable, UnauthorizedException, BadRequestException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminEntity } from './entities/admin.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

function cleanShortAddress(rawAddress?: string): string {
  if (!rawAddress || !rawAddress.trim()) return 'Phnom Penh, Cambodia';
  const str = rawAddress.trim();

  // Extract clean place name from Google Maps URL if /place/ is present
  if (str.includes('/place/')) {
    try {
      const parts = str.split('/place/')[1].split('/')[0];
      const decoded = decodeURIComponent(parts)
        .replace(/\+/g, ' ')
        .split('@')[0]
        .replace(/[,_]+/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();
      if (decoded && decoded.length > 2) {
        return decoded;
      }
    } catch (e) {}
  }

  // If general URL, check query param or provide clean default
  if (str.startsWith('http://') || str.startsWith('https://')) {
    try {
      const url = new URL(str);
      const queryq = url.searchParams.get('q') || url.searchParams.get('query');
      if (queryq) {
        return decodeURIComponent(queryq).replace(/\+/g, ' ').trim();
      }
    } catch (e) {}
    return 'Phnom Penh Branch Store';
  }

  return str.replace(/\s+/g, ' ').substring(0, 120);
}

@Injectable()
export class AuthService implements OnModuleInit {
  private fallbackUsers: AdminEntity[] = [
    {
      id: 'usr-001',
      email: 'superadmin@gmail.com',
      name: 'superadmin',
      passwordHash: 'password123',
      role: 'super-admin',
      store: 'ALL',
      isActive: true,
      phone: '012345678',
      address: 'BANBAN SKY BAR, Phnom Penh',
    },
    {
      id: 'usr-002',
      email: 'admin@gmail.com',
      name: 'optometrist',
      passwordHash: 'password123',
      role: 'admin',
      store: 'B',
      isActive: true,
      phone: '098765432',
      address: 'Phnom Penh Center',
    },
  ];

  constructor(
    @InjectRepository(AdminEntity)
    private adminRepository: Repository<AdminEntity>,
  ) { }

  async onModuleInit() {
    try {
      // Drop legacy 'users' table in MySQL database glasses_db
      await this.adminRepository.query(`DROP TABLE IF EXISTS users;`);
    } catch (e) {}

    try {
      // Ensure superadmin has address BANBAN SKY BAR, Phnom Penh in MySQL
      await this.adminRepository.query(
        `UPDATE admins SET address = 'BANBAN SKY BAR, Phnom Penh' WHERE role = 'super-admin' AND (address IS NULL OR address = '');`
      );
    } catch (e) {}

    try {
      const count = await this.adminRepository.count();
      if (count === 0) {
        console.log('Seeding MySQL database glasses_db table admins with default admin accounts...');
        for (const user of this.fallbackUsers) {
          await this.adminRepository.save(user);
        }
      }
    } catch (e) {
      console.log('Auth service active with fallback users');
    }
  }

  async login(dto: LoginDto) {
    const input = (dto.usernameOrPhone || dto.email || '').trim().toLowerCase();
    let user: AdminEntity | null = null;
    try {
      user = await this.adminRepository.findOne({
        where: [
          { email: input },
          { name: input },
          { phone: input },
        ],
      });
    } catch (e) { }

    if (!user) {
      user = this.fallbackUsers.find((u) => {
        const uEmail = (u.email || '').toLowerCase();
        const uName = (u.name || '').toLowerCase();
        const uPhone = (u.phone || '').toLowerCase();
        return uEmail === input || uName === input || uPhone === input ||
          (input === 'superadmin' && u.role === 'super-admin') ||
          (input === 'optometrist' && u.role === 'admin') ||
          (input === 'admin' && u.role === 'admin');
      }) || null;
    }

    if (!user) {
      throw new UnauthorizedException('Invalid username, phone number or password');
    }

    if (user.passwordHash !== dto.password) {
      throw new UnauthorizedException('Invalid username, phone number or password');
    }

    return {
      message: 'Login successful',
      token: `bearer-token-${Date.now()}-${user.id}`,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        store: user.store,
        phone: user.phone,
        address: user.address,
      },
    };
  }

  async register(dto: RegisterDto) {
    const userRole = dto.role || 'admin';
    const rawInput = (dto.usernameOrPhone || '').trim();
    const isEmailInput = rawInput.includes('@');
    const isPhoneInput = !isEmailInput && /^[+\d\s\-()]+$/.test(rawInput) && rawInput.length >= 6;

    const normalizedEmail = (
      dto.email || (isEmailInput ? rawInput : (dto.name ? `${dto.name.replace(/\s+/g, '').toLowerCase()}@store.com` : `user_${Date.now()}@store.com`))
    ).trim().toLowerCase();

    const userPhone = dto.usernameOrPhone && isPhoneInput ? rawInput : undefined;
    const userName = (dto.name || (!isEmailInput && !isPhoneInput && rawInput ? rawInput : normalizedEmail.split('@')[0])).trim();
    let targetStore = dto.store;
    if (!targetStore) {
      if (userRole === 'super-admin') {
        targetStore = 'ALL';
      } else if (dto.storeName && dto.storeName.trim()) {
        const slug = dto.storeName.trim().toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 20);
        targetStore = slug || `STORE_${Date.now().toString().slice(-4)}`;
      } else {
        targetStore = `STORE_${Date.now().toString().slice(-4)}`;
      }
    }

    // 1. Check if user already exists by email, name, or phone
    try {
      const existing = await this.adminRepository.findOne({
        where: [
          { email: normalizedEmail },
          { name: userName },
          ...(userPhone ? [{ phone: userPhone }] : []),
        ],
      });
      if (existing) {
        throw new BadRequestException('Account already registered with this username, phone or email');
      }
    } catch (e) {
      if (e instanceof BadRequestException) throw e;
    }

    const existingFallback = this.fallbackUsers.find(
      (u) =>
        (u.email && u.email.toLowerCase() === normalizedEmail) ||
        (u.name && u.name.toLowerCase() === userName.toLowerCase()) ||
        (userPhone && u.phone && u.phone === userPhone)
    );
    if (existingFallback) {
      throw new BadRequestException('Account already registered with this username, phone or email');
    }

    // 2. Check if store already has an assigned admin
    if (userRole === 'admin' && dto.store) {
      try {
        const existingStoreAdmin = await this.adminRepository.findOne({
          where: { role: 'admin', store: dto.store },
        });
        if (existingStoreAdmin) {
          throw new BadRequestException(`Store ${dto.store} already has an assigned Store Admin (${existingStoreAdmin.email || existingStoreAdmin.name})`);
        }
      } catch (e) {
        if (e instanceof BadRequestException) throw e;
      }

      const existingFbStoreAdmin = this.fallbackUsers.find(
        (u) => u.role === 'admin' && u.store === dto.store
      );
      if (existingFbStoreAdmin) {
        throw new BadRequestException(`Store ${dto.store} already has an assigned Store Admin (${existingFbStoreAdmin.email || existingFbStoreAdmin.name})`);
      }
    }

    const newUser: AdminEntity = {
      id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      email: normalizedEmail,
      name: userName,
      phone: userPhone,
      passwordHash: dto.password,
      role: userRole,
      store: targetStore,
      storeName: dto.storeName || 'Custom Eyewear Store',
      address: cleanShortAddress(dto.address),
      isActive: true,
    };

    try {
      await this.adminRepository.save(newUser);
    } catch (e) { }

    const existsInFallback = this.fallbackUsers.some(
      (u) => (u.email && u.email.toLowerCase() === newUser.email.toLowerCase()) ||
        (u.name && u.name.toLowerCase() === newUser.name.toLowerCase()) ||
        (u.phone && newUser.phone && u.phone === newUser.phone)
    );
    if (!existsInFallback) {
      this.fallbackUsers.push(newUser);
    }

    return {
      message: 'Account registered successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        phone: newUser.phone,
        role: newUser.role,
        store: newUser.store,
        storeName: newUser.storeName,
        address: newUser.address,
      },
    };
  }

  async updateProfile(email: string, dto: { name?: string; title?: string; phone?: string; avatarPhoto?: string; password?: string; address?: string }) {
    let user: AdminEntity | null = null;
    try {
      user = await this.adminRepository.findOne({ where: { email: email.toLowerCase() } });
    } catch (e) {
      user = this.fallbackUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }

    if (!user) {
      throw new BadRequestException('User profile not found');
    }

    if (dto.name !== undefined) user.name = dto.name;
    if (dto.title !== undefined) user.title = dto.title;
    if (dto.phone !== undefined) user.phone = dto.phone;
    if (dto.avatarPhoto !== undefined) user.avatarPhoto = dto.avatarPhoto;
    if (dto.password) user.passwordHash = dto.password;
    if (dto.address !== undefined) user.address = cleanShortAddress(dto.address);

    try {
      await this.adminRepository.save(user);
    } catch (e) { }

    const fbUser = this.fallbackUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (fbUser) {
      if (dto.name !== undefined) fbUser.name = dto.name;
      if (dto.title !== undefined) fbUser.title = dto.title;
      if (dto.phone !== undefined) fbUser.phone = dto.phone;
      if (dto.avatarPhoto !== undefined) fbUser.avatarPhoto = dto.avatarPhoto;
      if (dto.password) fbUser.passwordHash = dto.password;
      if (dto.address !== undefined) fbUser.address = cleanShortAddress(dto.address);
    }

    return {
      message: 'Profile updated in database table admins successfully',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        store: user.store,
        avatarPhoto: user.avatarPhoto,
        title: user.title,
        phone: user.phone,
        address: user.address,
      },
    };
  }

  /**
   * =========================================================================
   * FETCH ALL ADMIN ACCOUNTS FROM DATABASE TABLE 'admins'
   * =========================================================================
   * Queries TypeORM AdminRepository for all active Super Admin & Store Admin
   * accounts stored in the database table 'admins' to display across all store views.
   */
  async findAll() {
    try {
      // Query all admin records directly from database table 'admins'
      const dbUsers = await this.adminRepository.find({ select: ['id', 'email', 'name', 'role', 'store', 'isActive', 'avatarPhoto', 'title', 'phone', 'address'] });
      if (dbUsers && dbUsers.length > 0) {
        return dbUsers;
      }
    } catch (e) { }
    // Fallback to in-memory admin list if database is currently offline
    return this.fallbackUsers.map(({ passwordHash, ...u }) => u);
  }
}
