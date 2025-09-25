import { PreparedQuery } from '@pgtyped/query';

export type InsertVehicleParams = {
  muId: number;
  companyId: number | null;
  fleetId: number | null;
  groupId: number | null;
  plate: string;
  networkId: string | null;
  gsmNumber: string | null;
  brandName: string | null;
  modelName: string | null;
  vehicleLabel: string | null;
  iotGatewayEndpoint: string | null;
  vehicleTypeId: number;
  vehicleSubTypeId: number;
  protocolVersion: string;
  softwareVersion: number;
  hardwareVersion: number;
  frstDataTime: string | null;
  brandId: number;
};

export type InsertVehicleResult = {
  id: number;
  muId: number;
  companyId: number | null;
  fleetId: number | null;
  groupId: number | null;
  plate: string;
  networkId: string | null;
  gsmNumber: string | null;
  brandName: string | null;
  modelName: string | null;
  vehicleLabel: string | null;
  iotGatewayEndpoint: string | null;
  vehicleTypeId: number;
  vehicleSubTypeId: number;
  protocolVersion: string;
  softwareVersion: number;
  hardwareVersion: number;
  frstDataTime: string | null;
  brandId: number;
  createdAt: string;
  updatedAt: string;
};

const insertVehicleIR: any = {
  usedParamSet: {
    muId: true,
    companyId: true,
    fleetId: true,
    groupId: true,
    plate: true,
    networkId: true,
    gsmNumber: true,
    brandName: true,
    modelName: true,
    vehicleLabel: true,
    iotGatewayEndpoint: true,
    vehicleTypeId: true,
    vehicleSubTypeId: true,
    protocolVersion: true,
    softwareVersion: true,
    hardwareVersion: true,
    frstDataTime: true,
    brandId: true,
  },
  params: [],
  statement: `INSERT INTO vehicles (mu_id, company_id, fleet_id, group_id, plate, network_id, gsm_number, brand_name, model_name, vehicle_label, iot_gateway_endpoint, vehicle_type_id, vehicle_sub_type_id, protocol_version, software_version, hardware_version, frst_data_time, brand_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) RETURNING id, mu_id as "muId", company_id as "companyId", fleet_id as "fleetId", group_id as "groupId", plate, network_id as "networkId", gsm_number as "gsmNumber", brand_name as "brandName", model_name as "modelName", vehicle_label as "vehicleLabel", iot_gateway_endpoint as "iotGatewayEndpoint", vehicle_type_id as "vehicleTypeId", vehicle_sub_type_id as "vehicleSubTypeId", protocol_version as "protocolVersion", software_version as "softwareVersion", hardware_version as "hardwareVersion", frst_data_time as "frstDataTime", brand_id as "brandId", created_at as "createdAt", updated_at as "updatedAt"`,
};

export const insertVehicle = new PreparedQuery<
  InsertVehicleParams,
  InsertVehicleResult
>(insertVehicleIR);

export type GetVehicleByMuIdParams = { muId: number };
export type GetVehicleByMuIdResult = InsertVehicleResult & {
  companyName: string | null;
  fleetName: string | null;
  groupName: string | null;
};

const getVehicleByMuIdIR: any = {
  usedParamSet: { muId: true },
  params: [],
  statement: `SELECT v.*, c.name as "companyName", f.name as "fleetName", g.name as "groupName" FROM vehicles v LEFT JOIN companies c ON v.company_id = c.id LEFT JOIN fleets f ON v.fleet_id = f.id LEFT JOIN groups g ON v.group_id = g.id WHERE v.mu_id = $1 LIMIT 1`,
};

export const getVehicleByMuId = new PreparedQuery<
  GetVehicleByMuIdParams,
  GetVehicleByMuIdResult
>(getVehicleByMuIdIR);

export type GetVehiclesByCompanyParams = { companyId: number };
export type GetVehiclesByCompanyResult = InsertVehicleResult & {
  feetName: string | null;
  groupName: string | null;
};

const getVehiclesByCompanyIR: any = {
  usedParamSet: { companyId: true },
  params: [],
  statement: `SELECT v.*, f.name as "feetName", g.name as "groupName" FROM vehicles v LEFT JOIN fleets f ON v.fleet_id = f.id LEFT JOIN groups g ON v.group_id = g.id WHERE v.company_id = $1 ORDER BY v.plate`,
};

export const getVehiclesByCompany = new PreparedQuery<
  GetVehiclesByCompanyParams,
  GetVehiclesByCompanyResult
>(getVehiclesByCompanyIR);

export type GetVehiclesByCompanyFilteredParams = {
  companyId: number;
  feetId: number | null;
  groupId: number | null;
  networkId: string | null;
  plate: string | null;
};
export type GetVehiclesByCompanyFilteredResult = GetVehiclesByCompanyResult;

const getVehiclesByCompanyFilteredIR: any = {
  usedParamSet: {
    companyId: true,
    feetId: true,
    groupId: true,
    networkId: true,
    plate: true,
  },
  params: [],
  statement: `SELECT v.*, f.name as "feetName", g.name as "groupName" FROM vehicles v LEFT JOIN fleets f ON v.fleet_id = f.id LEFT JOIN groups g ON v.group_id = g.id WHERE v.company_id = $1 AND ($2::integer IS NULL OR v.fleet_id = $2) AND ($3::integer IS NULL OR v.group_id = $3) AND ($4::varchar IS NULL OR v.network_id = $4) AND ($5::varchar IS NULL OR v.plate ILIKE '%' || $5 || '%') ORDER BY v.plate`,
};

export const getVehiclesByCompanyFiltered = new PreparedQuery<
  GetVehiclesByCompanyFilteredParams,
  GetVehiclesByCompanyFilteredResult
>(getVehiclesByCompanyFilteredIR);

export type UpdateVehicleParams = {
  muId: number;
  fleetId: number | null;
  groupId: number | null;
  plate: string;
  networkId: string | null;
  gsmNumber: string | null;
  brandName: string | null;
  modelName: string | null;
  vehicleLabel: string | null;
  iotGatewayEndpoint: string | null;
  vehicleTypeId: number;
  vehicleSubTypeId: number;
  protocolVersion: string;
  softwareVersion: number;
  hardwareVersion: number;
  frstDataTime: string | null;
  brandId: number;
};
export type UpdateVehicleResult = InsertVehicleResult;

const updateVehicleIR: any = {
  usedParamSet: {
    muId: true,
    fleetId: true,
    groupId: true,
    plate: true,
    networkId: true,
    gsmNumber: true,
    brandName: true,
    modelName: true,
    vehicleLabel: true,
    iotGatewayEndpoint: true,
    vehicleTypeId: true,
    vehicleSubTypeId: true,
    protocolVersion: true,
    softwareVersion: true,
    hardwareVersion: true,
    frstDataTime: true,
    brandId: true,
  },
  params: [],
  statement: `UPDATE vehicles SET fleet_id = $1, group_id = $2, plate = $3, network_id = $4, gsm_number = $5, brand_name = $6, model_name = $7, vehicle_label = $8, iot_gateway_endpoint = $9, vehicle_type_id = $10, vehicle_sub_type_id = $11, protocol_version = $12, software_version = $13, hardware_version = $14, frst_data_time = $15, brand_id = $16, updated_at = NOW() WHERE mu_id = $17 RETURNING id, mu_id as "muId", company_id as "companyId", fleet_id as "fleetId", group_id as "groupId", plate, network_id as "networkId", gsm_number as "gsmNumber", brand_name as "brandName", model_name as "modelName", vehicle_label as "vehicleLabel", iot_gateway_endpoint as "iotGatewayEndpoint", vehicle_type_id as "vehicleTypeId", vehicle_sub_type_id as "vehicleSubTypeId", protocol_version as "protocolVersion", software_version as "softwareVersion", hardware_version as "hardwareVersion", frst_data_time as "frstDataTime", brand_id as "brandId", created_at as "createdAt", updated_at as "updatedAt"`,
};

export const updateVehicle = new PreparedQuery<
  UpdateVehicleParams,
  UpdateVehicleResult
>(updateVehicleIR);
