import { Controller, Get, UseGuards } from '@nestjs/common';
import { MonitoringService } from './monitoring.service';
import { TokenAuthGuard } from '../../modules/auth/token.guard';

@Controller('monitoring')
export class MonitoringController {
  constructor(private readonly monitoringService: MonitoringService) {}

  @Get('metrics')
  @UseGuards(TokenAuthGuard)
  getMetrics() {
    return this.monitoringService.getMetrics();
  }

  @Get('health')
  getHealth() {
    return this.monitoringService.getHealthStatus();
  }

  @Get('performance')
  @UseGuards(TokenAuthGuard)
  getPerformance() {
    return {
      endpointStats: this.monitoringService.getEndpointStats(),
      slowRequests: this.monitoringService.getSlowRequests(),
    };
  }
}
