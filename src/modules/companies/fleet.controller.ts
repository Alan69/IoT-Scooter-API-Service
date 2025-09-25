import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FleetService, Fleet, Group } from './fleet.service';
import { TokenAuthGuard } from '../auth/token.guard';
import { Company as CompanyDecorator } from '../auth/company.decorator';

@Controller('fleets')
export class FleetController {
  constructor(private readonly fleetService: FleetService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(TokenAuthGuard)
  async create(
    @Body() dto: { name: string },
    @CompanyDecorator() company: any,
  ): Promise<Fleet> {
    return this.fleetService.createFleet(company.id, dto.name);
  }

  @Get()
  @UseGuards(TokenAuthGuard)
  async findAll(@CompanyDecorator() company: any): Promise<Fleet[]> {
    return this.fleetService.getFleetsByCompany(company.id);
  }
}

@Controller('groups')
export class GroupController {
  constructor(private readonly fleetService: FleetService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(TokenAuthGuard)
  async create(
    @Body() dto: { fleetId: number; name: string },
    @CompanyDecorator() company: any,
  ): Promise<Group> {
    // Verify fleet belongs to company
    const fleets = await this.fleetService.getFleetsByCompany(company.id);
    const fleet = fleets.find(f => f.id === dto.fleetId);
    if (!fleet) {
      throw new Error('Fleet not found or does not belong to company');
    }

    return this.fleetService.createGroup(dto.fleetId, dto.name);
  }

  @Get()
  @UseGuards(TokenAuthGuard)
  async findAll(@CompanyDecorator() company: any): Promise<Group[]> {
    return this.fleetService.getGroupsByCompany(company.id);
  }
}
