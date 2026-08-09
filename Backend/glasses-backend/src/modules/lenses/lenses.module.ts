import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LensesController } from './lenses.controller';
import { LensesService } from './lenses.service';
import { LensEntity } from './entities/lens.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LensEntity])],
  controllers: [LensesController],
  providers: [LensesService],
  exports: [LensesService],
})
export class LensesModule {}
