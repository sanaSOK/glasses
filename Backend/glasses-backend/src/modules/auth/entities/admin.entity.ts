import { Entity, Column, PrimaryColumn, Index } from 'typeorm';

@Entity('admins')
export class AdminEntity {
  @PrimaryColumn()
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  passwordHash: string;

  @Column({ type: 'varchar', length: 20 })
  role: 'super-admin' | 'admin';

  @Column({ type: 'varchar', length: 100, default: 'ALL' })
  store: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'longtext', nullable: true })
  avatarPhoto?: string;

  @Column({ nullable: true })
  title?: string;

  @Index()
  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  storeName?: string;

  @Column({ type: 'text', nullable: true })
  address?: string;
}

export { AdminEntity as Admin, AdminEntity as UserEntity, AdminEntity as User };
