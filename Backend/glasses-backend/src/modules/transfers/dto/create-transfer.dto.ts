import { IsString, IsEnum, IsNumber, Min } from 'class-validator';

export class CreateTransferDto {
  @IsString()
  frameId: string;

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
