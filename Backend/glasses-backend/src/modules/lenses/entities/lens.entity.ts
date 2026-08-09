import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('lenses')
export class LensEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  type: string;

  @Column()
  index: string;

  @Column({ type: 'varchar', length: 10 })
  store: 'A' | 'B';

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'int', default: 5 })
  minStockAlert: number;

  @Column({ type: 'float', default: 0 })
  price: number;

  @Column({ default: 'Anti-Reflective' })
  coating: string;

  @Column({ type: 'longtext', nullable: true })
  imageUrl?: string;
}

export { LensEntity as Lens };
