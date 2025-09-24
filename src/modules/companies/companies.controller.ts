import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CompaniesService, Company } from './companies.service';
import { TokenAuthGuard } from '../auth/token.guard';
import { Company as CompanyDecorator } from '../auth/company.decorator';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateCompanyDto): Promise<Company> | Company {
    return this.companiesService.create(dto);
  }

  @Get('me')
  @UseGuards(TokenAuthGuard)
  me(@CompanyDecorator() company: any) {
    return { success: true, company };
  }
}
