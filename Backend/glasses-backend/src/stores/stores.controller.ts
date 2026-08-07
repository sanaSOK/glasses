import { Controller, Get, Query } from '@nestjs/common';
import { StoresService } from './stores.service';

@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Get('metrics')
  getMetrics(@Query('scope') scope?: 'A' | 'B' | 'ALL') {
    return this.storesService.getStoreMetrics(scope || 'ALL');
  }
}
