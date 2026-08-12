import { IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsOptional()
  @IsString()
  usernameOrPhone?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsString()
  @MinLength(4)
  password: string;
}
