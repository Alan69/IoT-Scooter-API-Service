import { Injectable, Logger, Inject } from '@nestjs/common';
import { interval } from 'rxjs';

export interface ApiRequest<T = any> {
  handler: () => Promise<T>;
  resolve: (value: T) => void;
  reject: (error: any) => void;
  timestamp: number;
  companyId: string;
}

@Injectable()
export class ThrottleQueueService {
  private readonly logger = new Logger(ThrottleQueueService.name);
  private queues = new Map<string, ApiRequest[]>();
  private requestCounts = new Map<
    string,
    { count: number; resetTime: number }
  >();
  private readonly defaultSecondsPerRequest: number;
  private readonly maxRequestsPerMinute: number;

  constructor(
    @Inject('DEFAULT_SECONDS_PER_REQUEST') defaultSecondsPerRequest: number = 1,
    @Inject('MAX_REQUESTS_PER_MINUTE') maxRequestsPerMinute: number = 60,
  ) {
    this.defaultSecondsPerRequest = defaultSecondsPerRequest;
    this.maxRequestsPerMinute = maxRequestsPerMinute;
  }

  onModuleInit() {
    // Process queued requests
    interval(this.defaultSecondsPerRequest * 1000).subscribe(() => {
      this.processQueues();
    });

    // Reset request counts every minute
    interval(60000).subscribe(() => {
      this.resetRequestCounts();
    });
  }

  private processQueues() {
    for (const [companyId, queue] of this.queues.entries()) {
      const req = queue.shift();
      if (req) {
        // Check if company has exceeded rate limit
        if (this.isRateLimited(companyId)) {
          req.reject(new Error('Rate limit exceeded'));
          continue;
        }

        // Execute the request
        req.handler().then(req.resolve).catch(req.reject);

        // Increment request count
        this.incrementRequestCount(companyId);
      }
    }
  }

  private resetRequestCounts() {
    const now = Date.now();
    for (const [companyId, data] of this.requestCounts.entries()) {
      if (now >= data.resetTime) {
        this.requestCounts.delete(companyId);
      }
    }
  }

  private isRateLimited(companyId: string): boolean {
    const data = this.requestCounts.get(companyId);
    if (!data) return false;

    return data.count >= this.maxRequestsPerMinute;
  }

  private incrementRequestCount(companyId: string) {
    const now = Date.now();
    const resetTime = now + 60000; // Reset in 1 minute

    const data = this.requestCounts.get(companyId);
    if (data) {
      data.count++;
    } else {
      this.requestCounts.set(companyId, { count: 1, resetTime });
    }
  }

  public enqueue<T>(companyId: string, handler: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const request: ApiRequest<T> = {
        handler,
        resolve,
        reject,
        timestamp: Date.now(),
        companyId,
      };

      if (!this.queues.has(companyId)) {
        this.queues.set(companyId, []);
      }

      this.queues.get(companyId)!.push(request);

      this.logger.debug(
        `Request queued for company ${companyId}. Queue length: ${this.queues.get(companyId)!.length}`,
      );
    });
  }

  public getQueueStatus(companyId: string): {
    queueLength: number;
    isRateLimited: boolean;
    requestsThisMinute: number;
  } {
    const queue = this.queues.get(companyId);
    const data = this.requestCounts.get(companyId);

    return {
      queueLength: queue ? queue.length : 0,
      isRateLimited: this.isRateLimited(companyId),
      requestsThisMinute: data ? data.count : 0,
    };
  }

  public clearQueue(companyId: string) {
    this.queues.delete(companyId);
    this.logger.log(`Cleared queue for company ${companyId}`);
  }
}
