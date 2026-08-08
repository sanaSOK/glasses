import { IsString, IsNumber, IsEnum, IsBoolean, IsArray, IsOptional, Min } from 'class-validator';

export class CreateFrameDto {
  @IsString()
  name: string;

  @IsString()
  code: string;

  @IsEnum(['A', 'B'])
  store: 'A' | 'B';

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  cost: number;

  @IsNumber()
  @Min(0)
  stock: number;

  @IsNumber()
  @Min(0)
  minStockAlert: number;

  @IsString()
  material: string;

  @IsString()
  rim: string;

  @IsString()
  style: string;

  @IsNumber()
  weightGrams: number;

  @IsArray()
  colors: string[];

  @IsString()
  imageUrl: string;

  @IsOptional()
  @IsBoolean()
  smartTechEnabled?: boolean;

  @IsOptional()
  @IsBoolean()
  blueLightFilterDefault?: boolean;
}
