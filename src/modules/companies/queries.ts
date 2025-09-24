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
