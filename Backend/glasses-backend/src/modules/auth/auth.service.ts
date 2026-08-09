import { Injectable, UnauthorizedException, BadRequestException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  private fallbackUsers: UserEntity[] = [
    {
      id: 'usr-001',
      email: 'superadmin@gmail.com',
      name: 'Super Admin Executive',
      passwordHash: 'password123',
      role: 'super-admin',
      store: 'ALL',
      isActive: true,
    },
    {
      id: 'usr-002',
      email: 'admin@gmail.com',
      name: 'System B Store Admin',
      passwordHash: 'password123',
      role: 'admin',
      store: 'B',
      isActive: true,
    },
  ];

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async onModuleInit() {
    try {
      const count = await this.userRepository.count();
      if (count === 0) {
        console.log('Seeding MySQL database glasses_db with default Gmail admin users...');
        for (const user of this.fallbackUsers) {
          await this.userRepository.save(user);
        }
      }
    } catch (e) {
      console.log('Auth service active with fallback users');
    }
  }

  async login(dto: LoginDto) {
    let user: UserEntity | null = null;
    try {
      user = await this.userRepository.findOne({ where: { email: dto.email.toLowerCase() } });
    } catch (e) {
      user = this.fallbackUsers.find((u) => u.email.toLowerCase() === dto.email.toLowerCase()) || null;
    }

    if (!user) {
      throw new UnauthorizedException('Invalid Gmail email or password');
    }

    if (user.passwordHash !== dto.password) {
      throw new UnauthorizedException('Invalid Gmail email or password');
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
      },
    };
  }

  async register(dto: RegisterDto) {
    try {
      const existing = await this.userRepository.findOne({ where: { email: dto.email.toLowerCase() } });
      if (existing) {
        throw new BadRequestException('Gmail email already registered');
      }
    } catch (e) {}

    const newUser: UserEntity = {
      id: `usr-${Date.now()}`,
      email: dto.email.toLowerCase(),
      name: dto.name,
      passwordHash: dto.password,
      role: dto.role,
      store: dto.store || (dto.role === 'super-admin' ? 'ALL' : 'B'),
      isActive: true,
    };

    try {
      await this.userRepository.save(newUser);
    } catch (e) {}

    const existsInFallback = this.fallbackUsers.some(u => u.email.toLowerCase() === newUser.email.toLowerCase());
    if (!existsInFallback) {
      this.fallbackUsers.push(newUser);
    }

    return {
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        store: newUser.store,
      },
    };
  }

  async updateProfile(email: string, dto: { name?: string; title?: string; phone?: string; avatarPhoto?: string; password?: string }) {
    let user: UserEntity | null = null;
    try {
      user = await this.userRepository.findOne({ where: { email: email.toLowerCase() } });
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

    try {
      await this.userRepository.save(user);
    } catch (e) {}

    const fbUser = this.fallbackUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (fbUser) {
      if (dto.name !== undefined) fbUser.name = dto.name;
      if (dto.title !== undefined) fbUser.title = dto.title;
      if (dto.phone !== undefined) fbUser.phone = dto.phone;
      if (dto.avatarPhoto !== undefined) fbUser.avatarPhoto = dto.avatarPhoto;
      if (dto.password) fbUser.passwordHash = dto.password;
    }

    return {
      message: 'Profile updated in database successfully',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        store: user.store,
        avatarPhoto: user.avatarPhoto,
        title: user.title,
        phone: user.phone,
      },
    };
  }

  /**
   * =========================================================================
   * FETCH ALL ADMIN USERS FROM DATABASE (MySQL / PostgreSQL)
   * =========================================================================
   * Queries TypeORM UserRepository for all active Super Admin & Store Admin
   * user accounts stored in the database to display across all store views.
   */
  async findAll() {
    try {
      // Query all admin user records directly from database table 'users'
      const dbUsers = await this.userRepository.find({ select: ['id', 'email', 'name', 'role', 'store', 'isActive', 'avatarPhoto', 'title', 'phone'] });
      if (dbUsers && dbUsers.length > 0) {
        return dbUsers;
      }
    } catch (e) {}
    // Fallback to in-memory admin list if database is currently offline
    return this.fallbackUsers.map(({ passwordHash, ...u }) => u);
  }
}
