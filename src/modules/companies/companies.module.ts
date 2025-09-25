import { Module } from '@nestjs/common';
import { CompaniesController } from './companies.controller';
import { CompaniesService } from './companies.service';
import { FleetController, GroupController } from './fleet.controller';
import { FleetService } from './fleet.service';

@Module({
  controllers: [CompaniesController, FleetController, GroupController],
  providers: [CompaniesService, FleetService],
  exports: [CompaniesService, FleetService],
})
export class CompaniesModule {}
