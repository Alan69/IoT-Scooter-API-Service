import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { MonitoringService } from './monitoring.service';

@Injectable()
export class MonitoringInterceptor implements NestInterceptor {
  constructor(
    @Inject(MonitoringService) private readonly monitoringService: MonitoringService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const startTime = Date.now();

    const endpoint = request.route?.path || request.url;
    const method = request.method;
    const companyId = request.company?.id?.toString();
    const userAgent = request.get('User-Agent');
    const ipAddress = request.ip || request.connection?.remoteAddress;

    return next.handle().pipe(
      tap(() => {
        const responseTime = Date.now() - startTime;
        const statusCode = response.statusCode;

        this.monitoringService.recordRequest(
          endpoint,
          method,
          responseTime,
          statusCode,
          companyId,
          userAgent,
          ipAddress,
        );
      }),
    );
  }
}
