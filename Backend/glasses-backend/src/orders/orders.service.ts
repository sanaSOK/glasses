import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';

export interface PrescriptionDetails {
  sphOD: number;
  cylOD: number;
  axisOD: number;
  sphOS: number;
  cylOS: number;
  axisOS: number;
  pd: number;
  addNear?: number;
}

export interface PrescriptionOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  store: 'A' | 'B';
  frameId: string;
  frameName: string;
  prescription: PrescriptionDetails;
  lensType: string;
  coating: string;
  stage: string;
  totalPrice: number;
  createdAt: string;
  estimatedDelivery: string;
  optometristName: string;
  notes?: string;
}

@Injectable()
export class OrdersService implements OnModuleInit {
  private fallbackOrders: PrescriptionOrder[] = [
    {
      id: 'ord-101',
      orderNumber: 'ORD-2026-0881',
      customerName: 'Eleanor Vance',
      customerPhone: '+1 (555) 234-5678',
      customerEmail: 'eleanor.v@example.com',
      store: 'A',
      frameId: 'frame-a1',
      frameName: 'Aura Titan Minimalist',
      prescription: {
        sphOD: -2.25,
        cylOD: -0.75,
        axisOD: 90,
        sphOS: -2.50,
        cylOS: -0.50,
        axisOS: 105,
        pd: 63,
        addNear: 1.50,
      },
      lensType: 'Progressive HD',
      coating: 'Diamond AR Coating',
      stage: 'Lens Edging',
      totalPrice: 589,
      createdAt: '2026-08-05 14:30',
      estimatedDelivery: '2026-08-08',
      optometristName: 'Dr. Marcus Vance, OD',
      notes: 'Requires ultra-thin 1.67 high-index lens design.',
    },
    {
      id: 'ord-102',
      orderNumber: 'ORD-2026-0882',
      customerName: 'Julian Sterling',
      customerPhone: '+1 (555) 876-5432',
      customerEmail: 'j.sterling@example.com',
      store: 'B',
      frameId: 'frame-b1',
      frameName: 'CyberPulse AR Smart Frame',
      prescription: {
        sphOD: -1.75,
        cylOD: 0.00,
        axisOD: 0,
        sphOS: -1.50,
        cylOS: -0.25,
        axisOS: 180,
        pd: 66,
      },
      lensType: 'Blue-Blocker Cyber',
      coating: 'Hydrophobic Super Clean',
      stage: 'Anti-Reflective Coating',
      totalPrice: 429,
      createdAt: '2026-08-06 09:15',
      estimatedDelivery: '2026-08-07',
      optometristName: 'Dr. Sarah Lin, OD',
      notes: 'Smart audio touch sync paired with customer phone.',
    },
    {
      id: 'ord-103',
      orderNumber: 'ORD-2026-0883',
      customerName: 'Sophia Rodriguez',
      customerPhone: '+1 (555) 432-1098',
      customerEmail: 'sophia.r@example.com',
      store: 'A',
      frameId: 'frame-a3',
      frameName: 'Bespoke Walnut Optics',
      prescription: {
        sphOD: 1.25,
        cylOD: -1.00,
        axisOD: 45,
        sphOS: 1.50,
        cylOS: -1.25,
        axisOS: 135,
        pd: 61,
        addNear: 2.00,
      },
      lensType: 'Photochromic Transitions',
      coating: 'Diamond AR Coating',
      stage: 'Ready for Pickup',
      totalPrice: 695,
      createdAt: '2026-08-04 11:20',
      estimatedDelivery: '2026-08-06',
      optometristName: 'Dr. Marcus Vance, OD',
    },
    {
      id: 'ord-104',
      orderNumber: 'ORD-2026-0884',
      customerName: 'David Chen',
      customerPhone: '+1 (555) 901-2345',
      customerEmail: 'dchen@example.com',
      store: 'B',
      frameId: 'frame-b2',
      frameName: 'OptiLite Flex-Urban',
      prescription: {
        sphOD: -4.00,
        cylOD: -0.50,
        axisOD: 175,
        sphOS: -3.75,
        cylOS: -0.75,
        axisOS: 10,
        pd: 64,
      },
      lensType: 'Single Vision',
      coating: 'Anti-Scratch Standard',
      stage: 'Order Received',
      totalPrice: 229,
      createdAt: '2026-08-06 16:45',
      estimatedDelivery: '2026-08-09',
      optometristName: 'Dr. Sarah Lin, OD',
    },
  ];

  constructor(
    @InjectRepository(OrderEntity)
    private orderRepository: Repository<OrderEntity>,
  ) {}

  async onModuleInit() {
    try {
      const count = await this.orderRepository.count();
      if (count === 0) {
        console.log('Seeding PostgreSQL database glasses_db with initial orders...');
        for (const item of this.fallbackOrders) {
          await this.orderRepository.save(item);
        }
      }
    } catch (e) {
      console.log('PostgreSQL orders init fallback active.');
    }
  }

  async findAll(store?: 'A' | 'B' | 'ALL', stage?: string): Promise<PrescriptionOrder[]> {
    try {
      const query = this.orderRepository.createQueryBuilder('order');
      if (store && store !== 'ALL') {
        query.andWhere('order.store = :store', { store });
      }
      if (stage && stage !== 'ALL') {
        query.andWhere('order.stage = :stage', { stage });
      }
      return await query.getMany();
    } catch (e) {
      return this.fallbackOrders.filter((order) => {
        if (store && store !== 'ALL' && order.store !== store) return false;
        if (stage && stage !== 'ALL' && order.stage !== stage) return false;
        return true;
      });
    }
  }

  async findOne(id: string): Promise<PrescriptionOrder> {
    try {
      const order = await this.orderRepository.findOne({ where: { id } });
      if (order) return order;
    } catch (e) {}
    const fb = this.fallbackOrders.find((o) => o.id === id);
    if (!fb) throw new NotFoundException(`Order with ID ${id} not found`);
    return fb;
  }

  async create(dto: CreateOrderDto): Promise<PrescriptionOrder> {
    const id = `ord-${Date.now()}`;
    const orderNumber = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const createdAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newOrder: PrescriptionOrder = {
      id,
      orderNumber,
      createdAt,
      stage: 'Order Received',
      ...dto,
    };

    try {
      return await this.orderRepository.save(newOrder);
    } catch (e) {
      this.fallbackOrders.unshift(newOrder);
      return newOrder;
    }
  }

  async updateStage(id: string, stage: string): Promise<PrescriptionOrder> {
    try {
      await this.orderRepository.update(id, { stage });
      return await this.findOne(id);
    } catch (e) {
      const order = await this.findOne(id);
      order.stage = stage;
      return order;
    }
  }
}
