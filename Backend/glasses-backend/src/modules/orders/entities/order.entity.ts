import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('orders')
export class OrderEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  orderNumber: string;

  @Column()
  customerName: string;

  @Column()
  customerPhone: string;

  @Column()
  customerEmail: string;

  @Column({ type: 'varchar', length: 10 })
  store: 'A' | 'B';

  @Column()
  frameId: string;

  @Column()
  frameName: string;

  @Column({ type: 'simple-json' })
  prescription: {
    sphOD: number;
    cylOD: number;
    axisOD: number;
    sphOS: number;
    cylOS: number;
    axisOS: number;
    pd: number;
    addNear?: number;
  };

  @Column()
  lensType: string;

  @Column()
  coating: string;

  @Column({ default: 'Order Received' })
  stage: string;

  @Column({ type: 'float' })
  totalPrice: number;

  @Column()
  createdAt: string;

  @Column()
  estimatedDelivery: string;

  @Column()
  optometristName: string;

  @Column({ nullable: true })
  notes?: string;
}

export { OrderEntity as Order };
