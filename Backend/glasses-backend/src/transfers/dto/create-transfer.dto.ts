import { IsString, IsEnum, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateTransferDto {
  @IsOptional()
  @IsString()
  itemType?: string;

  @IsOptional()
  @IsString()
  itemName?: string;

  @IsOptional()
  @IsString()
  frameId?: string;

  @IsOptional()
  @IsString()
  frameName?: string;

  @IsOptional()
  @IsString()
  lensId?: string;

  @IsOptional()
  @IsString()
  lensName?: string;

  @IsEnum(['A', 'B'])
  fromStore: 'A' | 'B';

  @IsEnum(['A', 'B'])
  toStore: 'A' | 'B';

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsString()
  requestedBy: string;
}
