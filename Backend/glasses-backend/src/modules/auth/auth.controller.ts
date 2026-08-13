import { Controller, Post, Put, Get, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Put('profile')
  async updateProfile(@Body() dto: UpdateProfileDto) {
    return this.authService.updateProfile(dto.email, dto);
  }

  @Get('users')
  async getUsers() {
    return this.authService.findAll();
  }

  @Get('admins')
  async getAdmins() {
    return this.authService.findAll();
  }
}
