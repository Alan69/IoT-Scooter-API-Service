import { PreparedQuery } from '@pgtyped/query';

export type InsertCompanyParams = { name: string; apiToken: string };
export type InsertCompanyResult = {
  id: number;
  name: string;
  apiToken: string;
  createdAt: string;
  updatedAt: string;
};

const insertCompanyIR: any = {
  usedParamSet: { name: true, apiToken: true },
  params: [
    {
      name: 'name',
      required: true,
      transform: { type: 'scalar' },
      locs: [{ a: 48, b: 53 }],
    },
    {
      name: 'apiToken',
      required: true,
      transform: { type: 'scalar' },
      locs: [{ a: 56, b: 65 }],
    },
  ],
  statement:
    'INSERT INTO companies (name, api_token)\nVALUES (:name!, :apiToken!)\nRETURNING id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"',
};
export const insertCompany = new PreparedQuery<
  InsertCompanyParams,
  InsertCompanyResult
>(insertCompanyIR);

export type GetCompanyByTokenParams = { token: string };
export type GetCompanyByTokenResult = {
  id: number;
  name: string;
  apiToken: string;
  createdAt: string;
  updatedAt: string;
};

const getCompanyByTokenIR: any = {
  usedParamSet: { token: true },
  params: [
    {
      name: 'token',
      required: true,
      transform: { type: 'scalar' },
      locs: [{ a: 128, b: 134 }],
    },
  ],
  statement:
    'SELECT id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"\nFROM companies\nWHERE api_token = :token!\nLIMIT 1',
};
export const getCompanyByToken = new PreparedQuery<
  GetCompanyByTokenParams,
  GetCompanyByTokenResult
>(getCompanyByTokenIR);

export type InsertFleetParams = { companyId: number; name: string };
export type InsertFleetResult = {
  id: number;
  companyId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
};

const insertFleetIR: any = {
  usedParamSet: { companyId: true, name: true },
  params: [],
  statement: `INSERT INTO fleets (company_id, name) VALUES ($1, $2) RETURNING id, company_id as "companyId", name, created_at as "createdAt", updated_at as "updatedAt"`,
};

export const insertFleet = new PreparedQuery<
  InsertFleetParams,
  InsertFleetResult
>(insertFleetIR);

export type GetFleetsByCompanyParams = { companyId: number };
export type GetFleetsByCompanyResult = {
  id: number;
  companyId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
};

const getFleetsByCompanyIR: any = {
  usedParamSet: { companyId: true },
  params: [],
  statement: `SELECT id, company_id as "companyId", name, created_at as "createdAt", updated_at as "updatedAt" FROM fleets WHERE company_id = $1 ORDER BY name`,
};

export const getFleetsByCompany = new PreparedQuery<
  GetFleetsByCompanyParams,
  GetFleetsByCompanyResult
>(getFleetsByCompanyIR);

export type InsertGroupParams = { fleetId: number; name: string };
export type InsertGroupResult = {
  id: number;
  fleetId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
};

const insertGroupIR: any = {
  usedParamSet: { fleetId: true, name: true },
  params: [],
  statement: `INSERT INTO groups (fleet_id, name) VALUES ($1, $2) RETURNING id, fleet_id as "fleetId", name, created_at as "createdAt", updated_at as "updatedAt"`,
};

export const insertGroup = new PreparedQuery<
  InsertGroupParams,
  InsertGroupResult
>(insertGroupIR);

export type GetGroupsByCompanyParams = { companyId: number };
export type GetGroupsByCompanyResult = {
  id: number;
  fleetId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  fleetName: string | null;
  companyName: string | null;
};

const getGroupsByCompanyIR: any = {
  usedParamSet: { companyId: true },
  params: [],
  statement: `SELECT g.id, g.fleet_id as "fleetId", g.name, g.created_at as "createdAt", g.updated_at as "updatedAt", f.name as "fleetName", c.name as "companyName" FROM groups g JOIN fleets f ON g.fleet_id = f.id JOIN companies c ON f.company_id = c.id WHERE f.company_id = $1 ORDER BY f.name, g.name`,
};

export const getGroupsByCompany = new PreparedQuery<
  GetGroupsByCompanyParams,
  GetGroupsByCompanyResult
>(getGroupsByCompanyIR);
