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
}

export { UserEntity as User };
