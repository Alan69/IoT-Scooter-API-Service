import { Injectable, Logger } from '@nestjs/common';

export interface ApiMetrics {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  averageResponseTime: number;
  requestsByEndpoint: Map<string, number>;
  requestsByCompany: Map<string, number>;
  errorsByType: Map<string, number>;
}

export interface PerformanceMetrics {
  timestamp: Date;
  endpoint: string;
  method: string;
  responseTime: number;
  statusCode: number;
  companyId?: string;
  userAgent?: string;
  ipAddress?: string;
}

@Injectable()
export class MonitoringService {
  private readonly logger = new Logger(MonitoringService.name);
  private metrics: ApiMetrics = {
    totalRequests: 0,
    successfulRequests: 0,
    failedRequests: 0,
    averageResponseTime: 0,
    requestsByEndpoint: new Map(),
    requestsByCompany: new Map(),
    errorsByType: new Map(),
  };

  private performanceHistory: PerformanceMetrics[] = [];
  private readonly maxHistorySize = 10000; // Keep last 10k requests

  recordRequest(
    endpoint: string,
    method: string,
    responseTime: number,
    statusCode: number,
    companyId?: string,
    userAgent?: string,
    ipAddress?: string,
  ) {
    // Update overall metrics
    this.metrics.totalRequests++;
    if (statusCode >= 200 && statusCode < 400) {
      this.metrics.successfulRequests++;
    } else {
      this.metrics.failedRequests++;
    }

    // Update endpoint metrics
    const currentEndpointCount = this.metrics.requestsByEndpoint.get(endpoint) || 0;
    this.metrics.requestsByEndpoint.set(endpoint, currentEndpointCount + 1);

    // Update company metrics
    if (companyId) {
      const currentCompanyCount = this.metrics.requestsByCompany.get(companyId) || 0;
      this.metrics.requestsByCompany.set(companyId, currentCompanyCount + 1);
    }

    // Update average response time
    const totalResponseTime = this.metrics.averageResponseTime * (this.metrics.totalRequests - 1) + responseTime;
    this.metrics.averageResponseTime = totalResponseTime / this.metrics.totalRequests;

    // Record performance data
    const performanceData: PerformanceMetrics = {
      timestamp: new Date(),
      endpoint,
      method,
      responseTime,
      statusCode,
      companyId,
      userAgent,
      ipAddress,
    };

    this.performanceHistory.push(performanceData);

    // Maintain history size limit
    if (this.performanceHistory.length > this.maxHistorySize) {
      this.performanceHistory.shift();
    }

    // Log slow requests
    if (responseTime > 5000) { // 5 seconds
      this.logger.warn(`Slow request: ${method} ${endpoint} took ${responseTime}ms`, {
        endpoint,
        method,
        responseTime,
        statusCode,
        companyId,
        ipAddress,
      });
    }

    // Log errors
    if (statusCode >= 400) {
      const errorType = statusCode >= 500 ? 'server_error' : 'client_error';
      const currentErrorCount = this.metrics.errorsByType.get(errorType) || 0;
      this.metrics.errorsByType.set(errorType, currentErrorCount + 1);

      this.logger.error(`API Error: ${method} ${endpoint} returned ${statusCode}`, {
        endpoint,
        method,
        responseTime,
        statusCode,
        companyId,
        ipAddress,
      });
    }
  }

  recordError(errorType: string, error: any, context?: any) {
    const currentErrorCount = this.metrics.errorsByType.get(errorType) || 0;
    this.metrics.errorsByType.set(errorType, currentErrorCount + 1);

    this.logger.error(`Application Error [${errorType}]: ${error.message}`, {
      error: error.message,
      stack: error.stack,
      context,
    });
  }

  getMetrics(): ApiMetrics {
    return {
      ...this.metrics,
      requestsByEndpoint: new Map(this.metrics.requestsByEndpoint),
      requestsByCompany: new Map(this.metrics.requestsByCompany),
      errorsByType: new Map(this.metrics.errorsByType),
    };
  }

  getPerformanceHistory(hours: number = 1): PerformanceMetrics[] {
    const cutoffTime = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.performanceHistory.filter(p => p.timestamp >= cutoffTime);
  }

  getSlowRequests(thresholdMs: number = 3000): PerformanceMetrics[] {
    return this.performanceHistory.filter(p => p.responseTime > thresholdMs);
  }

  getEndpointStats(): { endpoint: string; count: number; avgResponseTime: number }[] {
    const endpointStats = new Map<string, { count: number; totalResponseTime: number }>();

    this.performanceHistory.forEach(p => {
      const current = endpointStats.get(p.endpoint) || { count: 0, totalResponseTime: 0 };
      endpointStats.set(p.endpoint, {
        count: current.count + 1,
        totalResponseTime: current.totalResponseTime + p.responseTime,
      });
    });

    return Array.from(endpointStats.entries()).map(([endpoint, stats]) => ({
      endpoint,
      count: stats.count,
      avgResponseTime: stats.totalResponseTime / stats.count,
    }));
  }

  resetMetrics() {
    this.metrics = {
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      averageResponseTime: 0,
      requestsByEndpoint: new Map(),
      requestsByCompany: new Map(),
      errorsByType: new Map(),
    };
    this.performanceHistory = [];
    this.logger.log('Metrics reset');
  }

  // Health check method
  getHealthStatus() {
    const metrics = this.getMetrics();
    const recentErrors = this.getPerformanceHistory(0.1) // Last 6 minutes
      .filter(p => p.statusCode >= 400).length;

    return {
      status: recentErrors > 10 ? 'unhealthy' : 'healthy',
      uptime: process.uptime(),
      totalRequests: metrics.totalRequests,
      errorRate: metrics.totalRequests > 0 ? (metrics.failedRequests / metrics.totalRequests) * 100 : 0,
      averageResponseTime: metrics.averageResponseTime,
      recentErrors,
      timestamp: new Date().toISOString(),
    };
  }
}
