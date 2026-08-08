import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FramesController } from './frames.controller';
import { FramesService } from './frames.service';
import { FrameEntity } from './entities/frame.entity';

@Module({
  imports: [TypeOrmModule.forFeature([FrameEntity])],
  controllers: [FramesController],
  providers: [FramesService],
  exports: [FramesService],
})
export class FramesModule {}
