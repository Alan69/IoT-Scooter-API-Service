import { Module } from '@nestjs/common';
import { IntegrationsController } from './integrations.controller';
import { IntegrationsService } from './integrations.service';
import { VehiclesModule } from '../vehicles/vehicles.module';
import { IoTGatewayModule } from '../../libs/iot-gateway/iot-gateway.module';

@Module({
  imports: [VehiclesModule, IoTGatewayModule],
  controllers: [IntegrationsController],
  providers: [IntegrationsService],
  exports: [IntegrationsService],
})
export class IntegrationsModule {}
