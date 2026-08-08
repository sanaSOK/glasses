import { Controller, Post, Body } from '@nestjs/common';
import { AuthSuperAdminService } from './auth_super_admin.service';
import { LoginDto } from '../dto/login.dto';

@Controller('auth/super-admin')
export class AuthSuperAdminController {
  constructor(private readonly authSuperAdminService: AuthSuperAdminService) {}

  @Post('login')
  async loginSuperAdmin(@Body() dto: LoginDto) {
    return this.authSuperAdminService.loginSuperAdmin(dto);
  }
}
