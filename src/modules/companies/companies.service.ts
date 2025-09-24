import { Inject, Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { randomBytes } from 'node:crypto';
import { PG_POOL } from '../../libs/database/database.module';
import { Pool } from 'pg';
import { insertCompany, InsertCompanyResult } from './queries';

export interface Company {
  id: number;
  name: string;
  apiToken: string;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class CompaniesService {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async create(dto: CreateCompanyDto): Promise<Company> {
    const apiToken = this.generateApiToken();
    const rows = await insertCompany.run(
      { name: dto.name, apiToken },
      this.pool,
    );
    const row = rows[0] as InsertCompanyResult;
    return {
      id: row.id,
      name: row.name,
      apiToken: row.apiToken,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  private generateApiToken(): string {
    return randomBytes(24).toString('hex');
  }
}
