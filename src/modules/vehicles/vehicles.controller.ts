import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { VehiclesService, Vehicle } from './vehicles.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { TokenAuthGuard } from '../auth/token.guard';
import { Company as CompanyDecorator } from '../auth/company.decorator';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(TokenAuthGuard)
  async create(
    @Body() dto: CreateVehicleDto,
    @CompanyDecorator() company: any,
  ): Promise<Vehicle> {
    dto.companyId = company.id;
    return this.vehiclesService.create(dto);
  }

  @Get(':muId')
  @UseGuards(TokenAuthGuard)
  async findOne(
    @Param('muId') muId: string,
    @CompanyDecorator() company: any,
  ): Promise<Vehicle> {
    const vehicle = await this.vehiclesService.findByMuId(parseInt(muId));
    if (!vehicle || vehicle.companyId !== company.id) {
      throw new Error('Vehicle not found');
    }
    return vehicle;
  }

  @Put(':muId')
  @UseGuards(TokenAuthGuard)
  async update(
    @Param('muId') muId: string,
    @Body() dto: UpdateVehicleDto,
    @CompanyDecorator() company: any,
  ): Promise<Vehicle> {
    // Verify vehicle belongs to company
    const existingVehicle = await this.vehiclesService.findByMuId(
      parseInt(muId),
    );
    if (!existingVehicle || existingVehicle.companyId !== company.id) {
      throw new Error('Vehicle not found');
    }
    return this.vehiclesService.update(parseInt(muId), dto);
  }

  @Get()
  @UseGuards(TokenAuthGuard)
  async findAll(
    @CompanyDecorator() company: any,
    @Query('feetId') feetId?: string,
    @Query('groupId') groupId?: string,
    @Query('networkId') networkId?: string,
    @Query('plate') plate?: string,
  ): Promise<Vehicle[]> {
    return this.vehiclesService.findByCompanyFiltered(company.id, {
      feetId: feetId ? parseInt(feetId) : undefined,
      groupId: groupId ? parseInt(groupId) : undefined,
      networkId,
      plate,
    });
  }
}
