import { Module, Global, OnModuleInit } from '@nestjs/common';
import { ThrottleQueueService } from './throttle.service';

@Global()
@Module({
  providers: [
    ThrottleQueueService,
    {
      provide: 'DEFAULT_SECONDS_PER_REQUEST',
      useValue: process.env.DEFAULT_SECONDS_PER_REQUEST
        ? parseInt(process.env.DEFAULT_SECONDS_PER_REQUEST)
        : 1,
    },
    {
      provide: 'MAX_REQUESTS_PER_MINUTE',
      useValue: process.env.MAX_REQUESTS_PER_MINUTE
        ? parseInt(process.env.MAX_REQUESTS_PER_MINUTE)
        : 60,
    },
  ],
  exports: [ThrottleQueueService],
})
export class ThrottleModule implements OnModuleInit {
  constructor(private readonly throttleService: ThrottleQueueService) {}

  onModuleInit() {
    this.throttleService.onModuleInit();
  }
}
