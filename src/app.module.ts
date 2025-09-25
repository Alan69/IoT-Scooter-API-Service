import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CompaniesModule } from './modules/companies/companies.module';
import { DatabaseModule } from './libs/database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { IntegrationsModule } from './modules/integrations/integrations.module';
import { IoTGatewayModule } from './libs/iot-gateway/iot-gateway.module';
import { ThrottleModule } from './libs/throttle/throttle.module';
import { MonitoringModule } from './libs/monitoring/monitoring.module';
import { MonitoringInterceptor } from './libs/monitoring/monitoring.interceptor';

@Module({
  imports: [
    DatabaseModule,
    AuthModule,
    CompaniesModule,
    VehiclesModule,
    IntegrationsModule,
    IoTGatewayModule,
    ThrottleModule,
    MonitoringModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: MonitoringInterceptor,
    },
  ],
})
export class AppModule {}
