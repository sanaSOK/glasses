import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('frames')
export class FrameEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column({ type: 'varchar', length: 10 })
  store: 'A' | 'B';

  @Column({ type: 'float' })
  price: number;

  @Column({ type: 'float' })
  cost: number;

  @Column({ type: 'int' })
  stock: number;

  @Column({ type: 'int' })
  minStockAlert: number;

  @Column()
  material: string;

  @Column()
  rim: string;

  @Column()
  style: string;

  @Column({ type: 'int' })
  weightGrams: number;

  @Column({ type: 'simple-array' })
  colors: string[];

  @Column({ type: 'longtext' })
  imageUrl: string;

  @Column({ type: 'float', default: 4.8 })
  rating: number;

  @Column({ type: 'int', default: 0 })
  salesCount: number;

  @Column({ type: 'boolean', default: false })
  smartTechEnabled: boolean;

  @Column({ type: 'boolean', default: true })
  blueLightFilterDefault: boolean;
}

export { FrameEntity as Frame };
