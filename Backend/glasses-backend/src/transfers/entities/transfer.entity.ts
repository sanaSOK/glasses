import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('transfers')
export class TransferEntity {
  @PrimaryColumn()
  id: string;

  @Column({ nullable: true })
  itemType: string;

  @Column({ nullable: true })
  itemName: string;

  @Column({ nullable: true })
  frameId: string;

  @Column({ nullable: true })
  frameName: string;

  @Column({ nullable: true })
  lensId: string;

  @Column({ nullable: true })
  lensName: string;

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
