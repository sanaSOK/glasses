import { IsString, IsEnum, IsNumber, IsObject, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class PrescriptionDetailsDto {
  @IsNumber()
  sphOD: number;

  @IsNumber()
  cylOD: number;

  @IsNumber()
  axisOD: number;

  @IsNumber()
  sphOS: number;

  @IsNumber()
  cylOS: number;

  @IsNumber()
  axisOS: number;

  @IsNumber()
  pd: number;

  @IsOptional()
  @IsNumber()
  addNear?: number;
}

export class CreateOrderDto {
  @IsString()
  customerName: string;

  @IsString()
  customerPhone: string;

  @IsString()
  customerEmail: string;

  @IsEnum(['A', 'B'])
  store: 'A' | 'B';

  @IsString()
  frameId: string;

  @IsString()
  frameName: string;

  @IsObject()
  @ValidateNested()
  @Type(() => PrescriptionDetailsDto)
  prescription: PrescriptionDetailsDto;

  @IsString()
  lensType: string;

  @IsString()
  coating: string;

  @IsNumber()
  totalPrice: number;

  @IsString()
  estimatedDelivery: string;

  @IsString()
  optometristName: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
