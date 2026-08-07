import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { FramesService } from './frames.service';
import { CreateFrameDto } from './dto/create-frame.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Controller('frames')
export class FramesController {
  constructor(private readonly framesService: FramesService) {}

  @Get()
  findAll(
    @Query('store') store?: 'A' | 'B' | 'ALL',
    @Query('material') material?: string,
    @Query('search') search?: string,
  ) {
    return this.framesService.findAll(store, material, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.framesService.findOne(id);
  }

  @Post()
  create(@Body() createFrameDto: CreateFrameDto) {
    return this.framesService.create(createFrameDto);
  }

  @Patch(':id/stock')
  updateStock(@Param('id') id: string, @Body() updateStockDto: UpdateStockDto) {
    return this.framesService.updateStock(id, updateStockDto.stock);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.framesService.remove(id);
  }
}
