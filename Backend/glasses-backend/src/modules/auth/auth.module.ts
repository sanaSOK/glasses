import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AuthAdminController } from './auth_admin/auth_admin.controller';
import { AuthAdminService } from './auth_admin/auth_admin.service';
import { AuthSuperAdminController } from './auth_super_admin/auth_super_admin.controller';
import { AuthSuperAdminService } from './auth_super_admin/auth_super_admin.service';
import { AdminEntity } from './entities/admin.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdminEntity])],
  controllers: [AuthController, AuthAdminController, AuthSuperAdminController],
  providers: [AuthService, AuthAdminService, AuthSuperAdminService],
  exports: [AuthService, AuthAdminService, AuthSuperAdminService],
})
export class AuthModule {}
