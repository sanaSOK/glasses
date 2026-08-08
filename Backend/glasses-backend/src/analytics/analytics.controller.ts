import { Controller, Get } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('real-metrics')
  getRealMetrics() {
    return this.analyticsService.getRealMetrics();
  }

  @Get('revenue-velocity')
  getRevenueVelocity() {
    return this.analyticsService.getRevenueVelocity();
  }

  @Get('frame-shapes')
  getFrameShapes() {
    return this.analyticsService.getFrameShapePopularity();
  }

  @Get('lens-demand')
  getLensDemand() {
    return this.analyticsService.getLensDemand();
  }
}
