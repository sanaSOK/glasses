import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LensEntity } from './entities/lens.entity';
import { CreateLensDto } from './dto/create-lens.dto';

export interface Lens {
  id: string;
  name: string;
  type: string;
  index: string;
  store: 'A' | 'B';
  stock: number;
  minStockAlert: number;
  price: number;
  coating: string;
  imageUrl?: string;
}

/**
 * Service handling Database CRUD transactions for Glasses Lenses catalog.
 */
@Injectable()
export class LensesService implements OnModuleInit {
  // Pre-seeded Initial Database Catalog Items (5 for System A, 5 for System B)
  private fallbackLenses: Lens[] = [
    // System A Glasses Lenses (5 items in catalog)
    { id: 'lens-a1', name: 'Progressive HD Ultra 1.67', type: 'Progressive HD', index: '1.67', store: 'A', stock: 35, minStockAlert: 5, price: 180, coating: 'Diamond AR Coating' },
    { id: 'lens-a2', name: 'Photochromic Transitions Gen8', type: 'Photochromic Transitions', index: '1.67', store: 'A', stock: 20, minStockAlert: 5, price: 150, coating: 'Anti-Reflective Coating' },
    { id: 'lens-a3', name: 'Single Vision High Index 1.74', type: 'Single Vision', index: '1.74', store: 'A', stock: 18, minStockAlert: 5, price: 190, coating: 'Ultra Clean Coating' },
    { id: 'lens-a4', name: 'Bifocal Executive Diamond 1.60', type: 'Bifocal', index: '1.60', store: 'A', stock: 22, minStockAlert: 5, price: 165, coating: 'Scratch-Guard Diamond' },
    { id: 'lens-a5', name: 'Polarized Solar Optics 1.67', type: 'Polarized Solar', index: '1.67', store: 'A', stock: 16, minStockAlert: 5, price: 175, coating: 'UV400 Mirror Coating' },

    // System B Glasses Lenses (5 items in catalog)
    { id: 'lens-b1', name: 'Blue-Blocker Cyber 1.60', type: 'Blue-Blocker Cyber', index: '1.60', store: 'B', stock: 40, minStockAlert: 8, price: 110, coating: 'Blue Shield Coating' },
    { id: 'lens-b2', name: 'Single Vision Standard 1.56', type: 'Single Vision', index: '1.56', store: 'B', stock: 50, minStockAlert: 10, price: 75, coating: 'Anti-Scratch Coating' },
    { id: 'lens-b3', name: 'Bifocal Anti-Reflective 1.56', type: 'Bifocal', index: '1.56', store: 'B', stock: 25, minStockAlert: 5, price: 95, coating: 'Hydrophobic Coating' },
    { id: 'lens-b4', name: 'Polycarbonate Impact Shield 1.59', type: 'Impact Shield', index: '1.59', store: 'B', stock: 32, minStockAlert: 6, price: 85, coating: 'Oleophobic Coating' },
    { id: 'lens-b5', name: 'Digital Workstation Filter 1.60', type: 'Digital Blue', index: '1.60', store: 'B', stock: 28, minStockAlert: 6, price: 105, coating: 'Anti-Glare Coating' },
  ];

  constructor(
    @InjectRepository(LensEntity)
    private lensRepository: Repository<LensEntity>,
  ) { }

  /**
   * OnModuleInit: Seed Database table if empty with initial 10 lens items.
   */
  async onModuleInit() {
    try {
      const count = await this.lensRepository.count();
      if (count === 0) {
        console.log('Seeding database with initial 10 lens items (5 System A, 5 System B)...');
        for (const item of this.fallbackLenses) {
          await this.lensRepository.save(item);
        }
      }
    } catch (e) {
      console.log('Database lenses init active.');
    }
  }

  // ==========================================================
  // SHOW ALL GLASSES LENSES FROM DATABASE
  // Function: findAll()
  // Queries TypeORM Repository to fetch all lens records stored in DB table 'lenses'
  // SQL Equivalent: SELECT * FROM lenses;
  // ==========================================================
  async findAll(): Promise<Lens[]> {
    try {
      return await this.lensRepository.find();
    } catch (e) {
      return this.fallbackLenses;
    }
  }

  // ==========================================================
  // FIND LENS BY ID FROM DATABASE
  // SQL Equivalent: SELECT * FROM lenses WHERE id = :id;
  // ==========================================================
  async findOne(id: string): Promise<Lens> {
    try {
      const lens = await this.lensRepository.findOne({ where: { id } });
      if (lens) return lens;
    } catch (e) {
      // fallback
    }
    const fallback = this.fallbackLenses.find((l) => l.id === id);
    if (!fallback) throw new NotFoundException(`Lens with ID ${id} not found`);
    return fallback;
  }

  // ==========================================================
  // INSERT NEW LENS INTO DATABASE
  // SQL Equivalent: INSERT INTO lenses (...) VALUES (...);
  // ==========================================================
  async create(dto: CreateLensDto): Promise<Lens> {
    const newLens: Lens = {
      id: `lens-${Date.now()}`,
      ...dto,
    };
    this.fallbackLenses.unshift(newLens);
    try {
      return await this.lensRepository.save(newLens);
    } catch (e) {
      return newLens;
    }
  }

  // ==========================================================
  // UPDATE LENS STOCK IN DATABASE
  // SQL Equivalent: UPDATE lenses SET stock = :stock WHERE id = :id;
  // ==========================================================
  async updateStock(id: string, newStock: number): Promise<Lens> {
    const lens = await this.findOne(id);
    lens.stock = Math.max(0, newStock);
    try {
      return await this.lensRepository.save(lens);
    } catch (e) {
      return lens;
    }
  }
}
