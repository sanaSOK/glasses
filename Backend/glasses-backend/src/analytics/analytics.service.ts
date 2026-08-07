import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  getRevenueVelocity() {
    return [
      { month: 'Mar', revenueA: 32, revenueB: 22 },
      { month: 'Apr', revenueA: 38, revenueB: 25 },
      { month: 'May', revenueA: 41, revenueB: 29 },
      { month: 'Jun', revenueA: 44, revenueB: 31 },
      { month: 'Jul', revenueA: 42, revenueB: 35 },
      { month: 'Aug', revenueA: 48, revenueB: 38 },
    ];
  }

  getFrameShapePopularity() {
    return [
      { name: 'Executive Rectangle', percentage: 32, sales: 240, gradient: 'linear-gradient(90deg, #06b6d4, #3b82f6)' },
      { name: 'Round Optics', percentage: 26, sales: 195, gradient: 'linear-gradient(90deg, #8b5cf6, #ec4899)' },
      { name: 'Wayfarer Smart', percentage: 22, sales: 165, gradient: 'linear-gradient(90deg, #10b981, #06b6d4)' },
      { name: 'Aviator Vintage', percentage: 12, sales: 90, gradient: 'linear-gradient(90deg, #f59e0b, #ef4444)' },
      { name: 'Cat-Eye Crystal', percentage: 8, sales: 60, gradient: 'linear-gradient(90deg, #ec4899, #8b5cf6)' },
    ];
  }

  getLensDemand() {
    return [
      { name: 'Progressive HD', share: 38, count: 184, tag: 'System A Top', icon: 'eye', color: '#06b6d4' },
      { name: 'Blue-Blocker Cyber', share: 30, count: 145, tag: 'System B Top', icon: 'cpu', color: '#8b5cf6' },
      { name: 'Single Vision Ultra', share: 20, count: 96, tag: 'Standard', icon: 'sparkles', color: '#10b981' },
      { name: 'Photochromic Transitions', share: 12, count: 58, tag: 'Adaptive', icon: 'sun', color: '#f59e0b' },
    ];
  }
}
