import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('transfers')
export class TransferEntity {
  @PrimaryColumn()
  id: string;

  @Column()
  frameId: string;

  @Column()
  frameName: string;

  @Column({ type: 'varchar', length: 10 })
  fromStore: 'A' | 'B';

  @Column({ type: 'varchar', length: 10 })
  toStore: 'A' | 'B';

  @Column({ type: 'int' })
  quantity: number;

  @Column()
  requestedBy: string;

  @Column()
  timestamp: string;

  @Column({ default: 'Completed' })
  status: string;
}

export { TransferEntity as Transfer };
