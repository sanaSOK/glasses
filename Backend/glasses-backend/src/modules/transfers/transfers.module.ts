import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransfersController } from './transfers.controller';
import { TransfersService } from './transfers.service';
import { TransferEntity } from './entities/transfer.entity';
import { FramesModule } from '../frames/frames.module';

@Module({
  imports: [TypeOrmModule.forFeature([TransferEntity]), FramesModule],
  controllers: [TransfersController],
  providers: [TransfersService],
})
export class TransfersModule {}
