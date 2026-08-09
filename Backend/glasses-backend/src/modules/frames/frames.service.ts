import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FrameEntity } from './entities/frame.entity';
import { CreateFrameDto } from './dto/create-frame.dto';

export interface Frame {
  id: string;
  name: string;
  code: string;
  store: 'A' | 'B';
  price: number;
  cost: number;
  stock: number;
  minStockAlert: number;
  material: string;
  rim: string;
  style: string;
  weightGrams: number;
  colors: string[];
  imageUrl: string;
  rating: number;
  salesCount: number;
  smartTechEnabled?: boolean;
  blueLightFilterDefault?: boolean;
}

@Injectable()
export class FramesService implements OnModuleInit {
  private inMemoryFallbackFrames: Frame[] = [
    {
      id: 'frame-a1',
      name: 'Aura Titan Minimalist',
      code: 'VC-A101-TIT',
      store: 'A',
      price: 349,
      cost: 110,
      stock: 24,
      minStockAlert: 5,
      material: 'Titanium',
      rim: 'Rimless',
      style: 'Executive Rectangle',
      weightGrams: 14,
      colors: ['#38bdf8', '#e2e8f0', '#fbbf24'],
      imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      rating: 4.9,
      salesCount: 142,
      smartTechEnabled: false,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-a2',
      name: 'Vogue Heritage Aviator',
      code: 'VC-A204-AV',
      store: 'A',
      price: 420,
      cost: 145,
      stock: 18,
      minStockAlert: 6,
      material: 'Acetate',
      rim: 'Full Rim',
      style: 'Aviator',
      weightGrams: 22,
      colors: ['#78350f', '#1e293b', '#d97706'],
      imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
      rating: 4.8,
      salesCount: 98,
      smartTechEnabled: false,
      blueLightFilterDefault: false,
    },
    {
      id: 'frame-a3',
      name: 'Bespoke Walnut Optics',
      code: 'VC-A309-WD',
      store: 'A',
      price: 495,
      cost: 160,
      stock: 4,
      minStockAlert: 8,
      material: 'Premium Wood',
      rim: 'Semi-Rimless',
      style: 'Round Optics',
      weightGrams: 19,
      colors: ['#451a03', '#92400e'],
      imageUrl: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80',
      rating: 5.0,
      salesCount: 64,
      smartTechEnabled: false,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-a4',
      name: 'Sovereign Cat-Eye Crystal',
      code: 'VC-A412-CE',
      store: 'A',
      price: 380,
      cost: 120,
      stock: 15,
      minStockAlert: 5,
      material: 'Acetate',
      rim: 'Full Rim',
      style: 'Cat-Eye',
      weightGrams: 20,
      colors: ['#ec4899', '#06b6d4', '#f8fafc'],
      imageUrl: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80',
      rating: 4.7,
      salesCount: 115,
      smartTechEnabled: false,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-b1',
      name: 'CyberPulse AR Smart Frame',
      code: 'OC-B101-SMT',
      store: 'B',
      price: 299,
      cost: 95,
      stock: 32,
      minStockAlert: 10,
      material: 'Flex-Beta',
      rim: 'Bold Square',
      style: 'Wayfarer',
      weightGrams: 28,
      colors: ['#0f172a', '#6366f1', '#10b981'],
      imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
      rating: 4.8,
      salesCount: 230,
      smartTechEnabled: true,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-b2',
      name: 'OptiLite Flex-Urban',
      code: 'OC-B205-FLX',
      store: 'B',
      price: 149,
      cost: 40,
      stock: 45,
      minStockAlert: 12,
      material: 'Alloy',
      rim: 'Full Rim',
      style: 'Round Optics',
      weightGrams: 12,
      colors: ['#0284c7', '#dc2626', '#475569'],
      imageUrl: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80',
      rating: 4.6,
      salesCount: 310,
      smartTechEnabled: false,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-b3',
      name: 'BlueShield Cyber Shield',
      code: 'OC-B310-CYB',
      store: 'B',
      price: 189,
      cost: 55,
      stock: 3,
      minStockAlert: 10,
      material: 'Stainless',
      rim: 'Semi-Rimless',
      style: 'Geometric',
      weightGrams: 16,
      colors: ['#8b5cf6', '#06b6d4'],
      imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80',
      rating: 4.9,
      salesCount: 185,
      smartTechEnabled: true,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-b4',
      name: 'Velocity Sport Runner',
      code: 'OC-B415-SPT',
      store: 'B',
      price: 169,
      cost: 50,
      stock: 28,
      minStockAlert: 8,
      material: 'Flex-Beta',
      rim: 'Full Rim',
      style: 'Wayfarer',
      weightGrams: 21,
      colors: ['#f59e0b', '#0f172a'],
      imageUrl: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=600&q=80',
      rating: 4.5,
      salesCount: 160,
      smartTechEnabled: false,
      blueLightFilterDefault: false,
    },
    {
      id: 'frame-a5',
      name: 'Monarch Gold Titanium',
      code: 'VC-A520-GLD',
      store: 'A',
      price: 520,
      cost: 180,
      stock: 12,
      minStockAlert: 4,
      material: 'Titanium',
      rim: 'Rimless',
      style: 'Executive Rectangle',
      weightGrams: 15,
      colors: ['#eab308', '#71717a'],
      imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      rating: 4.9,
      salesCount: 78,
      smartTechEnabled: false,
      blueLightFilterDefault: true,
    },
    {
      id: 'frame-b5',
      name: 'HyperLight Aero Carbon',
      code: 'OC-B520-CRB',
      store: 'B',
      price: 215,
      cost: 70,
      stock: 35,
      minStockAlert: 8,
      material: 'Flex-Beta',
      rim: 'Bold Square',
      style: 'Wayfarer',
      weightGrams: 14,
      colors: ['#1e293b', '#06b6d4'],
      imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
      rating: 4.7,
      salesCount: 145,
      smartTechEnabled: true,
      blueLightFilterDefault: true,
    },
  ];

  constructor(
    @InjectRepository(FrameEntity)
    private frameRepository: Repository<FrameEntity>,
  ) {}

  async onModuleInit() {
    try {
      const count = await this.frameRepository.count();
      if (count === 0) {
        console.log('Seeding PostgreSQL database glasses_db with initial frames...');
        for (const item of this.inMemoryFallbackFrames) {
          await this.frameRepository.save(item);
        }
      }
    } catch (e) {
      console.log('PostgreSQL frames init fallback active.');
    }
  }

  async findAll(store?: 'A' | 'B' | 'ALL', material?: string, search?: string): Promise<Frame[]> {
    try {
      const query = this.frameRepository.createQueryBuilder('frame');
      if (store && store !== 'ALL') {
        query.andWhere('frame.store = :store', { store });
      }
      if (material && material !== 'ALL') {
        query.andWhere('frame.material = :material', { material });
      }
      if (search && search.trim()) {
        const q = `%${search.toLowerCase()}%`;
        query.andWhere('(LOWER(frame.name) LIKE :q OR LOWER(frame.code) LIKE :q)', { q });
      }
      return await query.getMany();
    } catch (e) {
      return this.inMemoryFallbackFrames.filter((frame) => {
        if (store && store !== 'ALL' && frame.store !== store) return false;
        if (material && material !== 'ALL' && frame.material !== material) return false;
        return true;
      });
    }
  }

  async findOne(id: string): Promise<Frame> {
    try {
      const frame = await this.frameRepository.findOne({ where: { id } });
      if (frame) return frame;
    } catch (e) {}
    const fb = this.inMemoryFallbackFrames.find((f) => f.id === id);
    if (!fb) throw new NotFoundException(`Frame with ID ${id} not found`);
    return fb;
  }

  async create(dto: CreateFrameDto): Promise<Frame> {
    const newFrame: Frame = {
      id: `frame-${Date.now()}`,
      ...dto,
      rating: 5.0,
      salesCount: 0,
    };
    try {
      return await this.frameRepository.save(newFrame);
    } catch (e) {
      this.inMemoryFallbackFrames.unshift(newFrame);
      return newFrame;
    }
  }

  async updateStock(id: string, newStock: number): Promise<Frame> {
    const stockVal = Math.max(0, newStock);
    try {
      await this.frameRepository.update(id, { stock: stockVal });
      return await this.findOne(id);
    } catch (e) {
      const frame = await this.findOne(id);
      frame.stock = stockVal;
      return frame;
    }
  }

  async remove(id: string): Promise<{ success: boolean }> {
    try {
      await this.frameRepository.delete(id);
      return { success: true };
    } catch (e) {
      return { success: true };
    }
  }
}
