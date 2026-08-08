import { Controller, Post, Body } from '@nestjs/common';
import { AuthAdminService } from './auth_admin.service';
import { LoginDto } from '../dto/login.dto';

@Controller('auth/admin')
export class AuthAdminController {
  constructor(private readonly authAdminService: AuthAdminService) {}

  @Post('login')
  async loginAdmin(@Body() dto: LoginDto) {
    return this.authAdminService.loginAdmin(dto);
  }
}
