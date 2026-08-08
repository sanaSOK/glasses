import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransferEntity } from './entities/transfer.entity';
import { CreateTransferDto } from './dto/create-transfer.dto';
import { FramesService } from '../frames/frames.service';

export interface CrossStoreTransfer {
  id: string;
  frameId: string;
  frameName: string;
  fromStore: 'A' | 'B';
  toStore: 'A' | 'B';
  quantity: number;
  requestedBy: string;
  timestamp: string;
  status: string;
}

@Injectable()
export class TransfersService implements OnModuleInit {
  private fallbackTransfers: CrossStoreTransfer[] = [
    {
      id: 'tr-01',
      frameId: 'frame-a1',
      frameName: 'Aura Titan Minimalist',
      fromStore: 'A',
      toStore: 'B',
      quantity: 5,
      requestedBy: 'Store B Manager (Alex)',
      timestamp: '2026-08-05 16:00',
      status: 'Completed',
    },
    {
      id: 'tr-02',
      frameId: 'frame-b3',
      frameName: 'BlueShield Cyber Shield',
      fromStore: 'B',
      toStore: 'A',
      quantity: 4,
      requestedBy: 'System A Optometrist',
      timestamp: '2026-08-06 10:30',
      status: 'In Transit',
    },
  ];

  constructor(
    @InjectRepository(TransferEntity)
    private transferRepository: Repository<TransferEntity>,
    private framesService: FramesService,
  ) {}

  async onModuleInit() {
    try {
      const count = await this.transferRepository.count();
      if (count === 0) {
        console.log('Seeding PostgreSQL database glasses_db with initial transfer logs...');
        for (const item of this.fallbackTransfers) {
          await this.transferRepository.save(item);
        }
      }
    } catch (e) {
      console.log('PostgreSQL transfers init fallback active.');
    }
  }

  async findAll(): Promise<CrossStoreTransfer[]> {
    try {
      return await this.transferRepository.find({ order: { timestamp: 'DESC' } });
    } catch (e) {
      return this.fallbackTransfers;
    }
  }

  async create(dto: CreateTransferDto): Promise<CrossStoreTransfer> {
    const frame = await this.framesService.findOne(dto.frameId);
    
    // Deduct stock from target frame
    await this.framesService.updateStock(dto.frameId, frame.stock - dto.quantity);

    const newTransfer: CrossStoreTransfer = {
      id: `tr-${Date.now()}`,
      frameId: dto.frameId,
      frameName: frame.name,
      fromStore: dto.fromStore,
      toStore: dto.toStore,
      quantity: dto.quantity,
      requestedBy: dto.requestedBy,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Completed',
    };

    try {
      return await this.transferRepository.save(newTransfer);
    } catch (e) {
      this.fallbackTransfers.unshift(newTransfer);
      return newTransfer;
    }
  }
}
