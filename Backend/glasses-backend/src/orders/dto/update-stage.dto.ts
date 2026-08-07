import { IsString, IsEnum } from 'class-validator';

export class UpdateStageDto {
  @IsEnum([
    'Order Received',
    'Prescription Verified',
    'Lens Edging',
    'Anti-Reflective Coating',
    'Quality Assurance',
    'Ready for Pickup',
    'Delivered',
  ])
  stage: string;
}
