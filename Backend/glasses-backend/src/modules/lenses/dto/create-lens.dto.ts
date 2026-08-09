import { IsString, IsEnum, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateLensDto {
  @IsString()
  name: string;

  @IsString()
  type: string;

  @IsString()
  index: string;

  @IsEnum(['A', 'B'])
  store: 'A' | 'B';

  @IsNumber()
  @Min(0)
  stock: number;

  @IsNumber()
  @Min(1)
  minStockAlert: number;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  coating: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;
}
