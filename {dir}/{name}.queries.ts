/** Types generated for queries found in "src/modules/companies/queries.sql" */
import { PreparedQuery } from '@pgtyped/query';

/** Query 'InsertCompany' is invalid, so its result is assigned type 'never' */
export type IInsertCompanyResult = never;

/** Query 'InsertCompany' is invalid, so its parameters are assigned type 'never' */
export type IInsertCompanyParams = never;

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

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO companies (name, api_token)
 * VALUES (:name!, :apiToken!)
 * RETURNING id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"
 * ```
 */
export const insertCompany = new PreparedQuery<
  IInsertCompanyParams,
  IInsertCompanyResult
>(insertCompanyIR);

/** Query 'GetCompanyByToken' is invalid, so its result is assigned type 'never' */
export type IGetCompanyByTokenResult = never;

/** Query 'GetCompanyByToken' is invalid, so its parameters are assigned type 'never' */
export type IGetCompanyByTokenParams = never;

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

/**
 * Query generated from SQL:
 * ```
 * SELECT id, name, api_token as "apiToken", created_at as "createdAt", updated_at as "updatedAt"
 * FROM companies
 * WHERE api_token = :token!
 * LIMIT 1
 * ```
 */
export const getCompanyByToken = new PreparedQuery<
  IGetCompanyByTokenParams,
  IGetCompanyByTokenResult
>(getCompanyByTokenIR);
