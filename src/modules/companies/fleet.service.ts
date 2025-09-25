import { Inject, Injectable } from '@nestjs/common';
import { PG_POOL } from '../../libs/database/database.module';
import { Pool } from 'pg';
import {
  insertFleet,
  InsertFleetResult,
  getFleetsByCompany,
  insertGroup,
  InsertGroupResult,
  getGroupsByCompany,
} from './queries';

export interface Fleet {
  id: number;
  companyId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Group {
  id: number;
  fleetId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  fleetName?: string;
  companyName?: string;
}

@Injectable()
export class FleetService {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async createFleet(companyId: number, name: string): Promise<Fleet> {
    const rows = await insertFleet.run({ companyId, name }, this.pool);
    const row = rows[0] as InsertFleetResult;
    return {
      id: row.id,
      companyId: row.companyId,
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  async getFleetsByCompany(companyId: number): Promise<Fleet[]> {
    const rows = await getFleetsByCompany.run({ companyId }, this.pool);
    return rows.map((row) => ({
      id: row.id,
      companyId: row.companyId,
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }));
  }

  async createGroup(fleetId: number, name: string): Promise<Group> {
    const rows = await insertGroup.run({ fleetId, name }, this.pool);
    const row = rows[0] as InsertGroupResult;
    return {
      id: row.id,
      fleetId: row.fleetId,
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  async getGroupsByCompany(companyId: number): Promise<Group[]> {
    const rows = await getGroupsByCompany.run({ companyId }, this.pool);
    return rows.map((row) => ({
      id: row.id,
      fleetId: row.fleetId,
      name: row.name,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      fleetName: row.fleetName,
      companyName: row.companyName,
    }));
  }
}
