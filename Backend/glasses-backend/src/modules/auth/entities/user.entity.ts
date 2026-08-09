import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('users')
export class UserEntity {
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

  @Column({ nullable: true })
  phone?: string;
}

export { UserEntity as User };
