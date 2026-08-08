import { IsEmail, IsString, MinLength, IsEnum, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  name: string;

  @IsString()
  @MinLength(4)
  password: string;

  @IsEnum(['super-admin', 'admin'])
  role: 'super-admin' | 'admin';

  @IsOptional()
  @IsEnum(['A', 'B', 'ALL'])
  store?: 'A' | 'B' | 'ALL';
}
