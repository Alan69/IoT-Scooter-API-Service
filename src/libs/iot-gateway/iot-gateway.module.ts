import { Module } from '@nestjs/common';
import { IoTGatewayService } from './iot-gateway.service';

@Module({
  providers: [IoTGatewayService],
  exports: [IoTGatewayService],
})
export class IoTGatewayModule {}
