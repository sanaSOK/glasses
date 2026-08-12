import { IsString, MinLength, IsEnum, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsString()
  usernameOrPhone: string;

  @IsString()
  @MinLength(4)
  password: string;

  @IsString()
  storeName: string;

  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(['super-admin', 'admin'])
  role?: 'super-admin' | 'admin';

  @IsOptional()
  @IsString()
  store?: string;
}
