import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Headers,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiHeader,
  ApiBody,
} from '@nestjs/swagger';
import {
  IntegrationsService,
  CarControlResponse,
  CarControlStatusResponse,
  DistanceResponse,
} from './integrations.service';
import { CarControlCommandDto } from './dto/car-control-command.dto';
import { VehiclesService, VehicleInfo } from '../vehicles/vehicles.service';
import { TokenAuthGuard } from '../auth/token.guard';
import { Company as CompanyDecorator } from '../auth/company.decorator';

@ApiTags('Car Controls', 'Vehicle Locations')
@Controller('su0/api/integrations')
export class IntegrationsController {
  constructor(
    private readonly integrationsService: IntegrationsService,
    private readonly vehiclesService: VehiclesService,
  ) {}

  @Post('car-controls')
  @HttpCode(HttpStatus.OK)
  @UseGuards(TokenAuthGuard)
  @ApiOperation({ summary: 'Send car control command (start/stop engine)' })
  @ApiHeader({
    name: 'Mobiliz-Token',
    description: 'API token for authentication',
    required: true,
  })
  @ApiBody({
    type: CarControlCommandDto,
    description: 'Car control command parameters',
  })
  @ApiResponse({
    status: 200,
    description: 'Command sent successfully',
    type: Object,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid request or vehicle not found',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - invalid API token',
  })
  async sendCarControl(
    @Headers('mobiliz-token') token: string,
    @Body() command: CarControlCommandDto,
    @CompanyDecorator() company?: any,
  ): Promise<CarControlResponse> {
    return this.integrationsService.sendCarControl(command, company?.id || 0);
  }

  @Get('car-controls')
  @UseGuards(TokenAuthGuard)
  async getCarControlStatus(
    @Headers('mobiliz-token') token: string,
    @Query('muId') muId: string,
    @CompanyDecorator() company?: any,
  ): Promise<CarControlStatusResponse> {
    return this.integrationsService.getCarControlStatus(
      parseInt(muId),
      company?.id || 0,
    );
  }

  @Get('locations')
  @UseGuards(TokenAuthGuard)
  async getLocations(
    @Headers('mobiliz-token') token: string,
    @Query('muId') muId?: string,
    @CompanyDecorator() company?: any,
  ) {
    return this.integrationsService.getVehicleLocations(
      muId ? parseInt(muId) : null,
      company?.id || 0,
    );
  }

  @Get('distance')
  @UseGuards(TokenAuthGuard)
  async getDistance(
    @Headers('mobiliz-token') token: string,
    @Query('startTime') startTime: string,
    @Query('endTime') endTime: string,
    @Query('muId') muId: string,
    @CompanyDecorator() company?: any,
  ): Promise<DistanceResponse> {
    return this.integrationsService.getDistanceBetween(
      parseInt(muId),
      startTime,
      endTime,
      company?.id || 0,
    );
  }

  @Get('activity/total')
  @UseGuards(TokenAuthGuard)
  async getTotalMileage(
    @Headers('mobiliz-token') token: string,
    @Query('muId') muId: string,
    @CompanyDecorator() company?: any,
  ) {
    return this.integrationsService.getTotalMileage(
      parseInt(muId),
      company?.id || 0,
    );
  }

  @Get('vehicles')
  @UseGuards(TokenAuthGuard)
  async getVehicles(
    @Headers('mobiliz-token') token: string,
    @Query('feetId') feetId?: string,
    @Query('groupId') groupId?: string,
    @Query('networkId') networkId?: string,
    @Query('plate') plate?: string,
    @CompanyDecorator() company?: any,
  ): Promise<{
    success: boolean;
    type: 'SUCCESS';
    message: null;
    result: VehicleInfo[];
    errors: null;
  }> {
    const vehicles = await this.vehiclesService.findByCompanyFiltered(
      company.id,
      {
        feetId: feetId ? parseInt(feetId) : undefined,
        groupId: groupId ? parseInt(groupId) : undefined,
        networkId,
        plate,
      },
    );

    const vehicleInfos = vehicles.map((vehicle) =>
      this.vehiclesService.vehicleToVehicleInfo(vehicle),
    );

    return {
      success: true,
      type: 'SUCCESS',
      message: null,
      result: vehicleInfos,
      errors: null,
    };
  }
}
