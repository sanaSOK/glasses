import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { FrameEntity } from '../frames/entities/frame.entity';
import { OrderEntity } from '../orders/entities/order.entity';
import { TransferEntity } from '../transfers/entities/transfer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FrameEntity, OrderEntity, TransferEntity])],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
  exports: [AnalyticsService],
})
export class AnalyticsModule {}
