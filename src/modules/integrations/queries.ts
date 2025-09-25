import { PreparedQuery } from '@pgtyped/query';

export type InsertCarControlCommandParams = {
  outboundId: number;
  muId: number;
  command: string;
  state: string;
  message: any;
};

export type InsertCarControlCommandResult = {
  id: number;
  outboundId: number;
  muId: number;
  command: string;
  state: string;
  status: string;
  processTime: string | null;
  insertTime: string;
  message: any;
  cause: string | null;
  createdAt: string;
};

const insertCarControlCommandIR: any = {
  usedParamSet: {
    outboundId: true,
    muId: true,
    command: true,
    state: true,
    message: true,
  },
  params: [],
  statement: `INSERT INTO car_control_commands (outbound_id, mu_id, command, state, message) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
};

export const insertCarControlCommand = new PreparedQuery<
  InsertCarControlCommandParams,
  InsertCarControlCommandResult
>(insertCarControlCommandIR);

export type GetLatestCarControlCommandParams = { muId: number };
export type GetLatestCarControlCommandResult = InsertCarControlCommandResult;

const getLatestCarControlCommandIR: any = {
  usedParamSet: { muId: true },
  params: [],
  statement: `SELECT * FROM car_control_commands WHERE mu_id = $1 ORDER BY insert_time DESC LIMIT 1`,
};

export const getLatestCarControlCommand = new PreparedQuery<
  GetLatestCarControlCommandParams,
  GetLatestCarControlCommandResult
>(getLatestCarControlCommandIR);

export type UpdateCarControlStatusParams = {
  outboundId: number;
  status: string;
  processTime: string | null;
  cause: string | null;
};

export type UpdateCarControlStatusResult = InsertCarControlCommandResult;

const updateCarControlStatusIR: any = {
  usedParamSet: {
    outboundId: true,
    status: true,
    processTime: true,
    cause: true,
  },
  params: [],
  statement: `UPDATE car_control_commands SET status = $1, process_time = $2, cause = $3 WHERE outbound_id = $4 RETURNING *`,
};

export const updateCarControlStatus = new PreparedQuery<
  UpdateCarControlStatusParams,
  UpdateCarControlStatusResult
>(updateCarControlStatusIR);

export type InsertVehicleLocationParams = {
  muId: number;
  longitude: number;
  latitude: number;
  altitude: number;
  speed: number;
  engineStatus: string;
  ignitionStatus: string;
  batteryLevel: number;
  mainSupplyVoltage: number;
  state: string;
  city: string;
  town: string;
  quarter: string;
  way: string;
  gpsDataCounter: number;
  operationMode: string | null;
  emergencyMode: string;
  dataTime: string;
  gpsTime: string;
};

export type InsertVehicleLocationResult = {
  id: number;
};

const insertVehicleLocationIR: any = {
  usedParamSet: {
    muId: true,
    longitude: true,
    latitude: true,
    altitude: true,
    speed: true,
    engineStatus: true,
    ignitionStatus: true,
    batteryLevel: true,
    mainSupplyVoltage: true,
    state: true,
    city: true,
    town: true,
    quarter: true,
    way: true,
    gpsDataCounter: true,
    operationMode: true,
    emergencyMode: true,
    dataTime: true,
    gpsTime: true,
  },
  params: [],
  statement: `INSERT INTO vehicle_locations (mu_id, longitude, latitude, altitude, speed, engine_status, ignition_status, battery_level, main_supply_voltage, state, city, town, quarter, way, gps_data_counter, operation_mode, emergency_mode, data_time, gps_time) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19) ON CONFLICT (mu_id, data_time) DO NOTHING RETURNING id`,
};

export const insertVehicleLocation = new PreparedQuery<
  InsertVehicleLocationParams,
  InsertVehicleLocationResult
>(insertVehicleLocationIR);

export type GetLatestVehicleLocationParams = { muId: number };
export type GetLatestVehicleLocationResult = {
  id: number;
  muId: number;
  longitude: number;
  latitude: number;
  altitude: number;
  speed: number;
  engine: string;
  ignition: string;
  batteryLevel: number;
  mainSupplyVoltage: number;
  state: string;
  city: string;
  town: string;
  quarter: string;
  way: string;
  gpsDataCounter: number;
  operationMode: string | null;
  emergencyMode: string;
  dataTime: string;
  gpsTime: string;
  createdAt: string;
};

const getLatestVehicleLocationIR: any = {
  usedParamSet: { muId: true },
  params: [],
  statement: `SELECT id, mu_id as "muId", longitude, latitude, altitude, speed, engine_status as "engine", ignition_status as "ignition", battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage", state, city, town, quarter, way, gps_data_counter as "gpsDataCounter", operation_mode as "operationMode", emergency_mode as "emergencyMode", data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt" FROM vehicle_locations WHERE mu_id = $1 ORDER BY data_time DESC LIMIT 1`,
};

export const getLatestVehicleLocation = new PreparedQuery<
  GetLatestVehicleLocationParams,
  GetLatestVehicleLocationResult
>(getLatestVehicleLocationIR);

export type GetVehicleLocationsBetweenParams = {
  muId: number;
  startTime: string;
  endTime: string;
};
export type GetVehicleLocationsBetweenResult = GetLatestVehicleLocationResult;

const getVehicleLocationsBetweenIR: any = {
  usedParamSet: { muId: true, startTime: true, endTime: true },
  params: [],
  statement: `SELECT id, mu_id as "muId", longitude, latitude, altitude, speed, engine_status as "engine", ignition_status as "ignition", battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage", state, city, town, quarter, way, gps_data_counter as "gpsDataCounter", operation_mode as "operationMode", emergency_mode as "emergencyMode", data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt" FROM vehicle_locations WHERE mu_id = $1 AND data_time >= $2 AND data_time <= $3 ORDER BY data_time`,
};

export const getVehicleLocationsBetween = new PreparedQuery<
  GetVehicleLocationsBetweenParams,
  GetVehicleLocationsBetweenResult
>(getVehicleLocationsBetweenIR);

export type GetVehicleTotalMileageParams = { muId: number };
export type GetVehicleTotalMileageResult = { totalDistance: number };

const getVehicleTotalMileageIR: any = {
  usedParamSet: { muId: true },
  params: [],
  statement: `SELECT COALESCE(SUM(total_distance), 0) as "totalDistance" FROM vehicle_activity WHERE mu_id = $1`,
};

export const getVehicleTotalMileage = new PreparedQuery<
  GetVehicleTotalMileageParams,
  GetVehicleTotalMileageResult
>(getVehicleTotalMileageIR);

export type UpdateVehicleMileageParams = {
  muId: number;
  totalDistance: number;
};
export type UpdateVehicleMileageResult = {
  id: number;
  muId: number;
  totalDistance: number;
  lastUpdate: string;
  createdAt: string;
};

const updateVehicleMileageIR: any = {
  usedParamSet: { muId: true, totalDistance: true },
  params: [],
  statement: `INSERT INTO vehicle_activity (mu_id, total_distance, last_update) VALUES ($1, $2, NOW()) ON CONFLICT (mu_id) DO UPDATE SET total_distance = EXCLUDED.total_distance, last_update = NOW() RETURNING id, mu_id as "muId", total_distance as "totalDistance", last_update as "lastUpdate", created_at as "createdAt"`,
};

export const updateVehicleMileage = new PreparedQuery<
  UpdateVehicleMileageParams,
  UpdateVehicleMileageResult
>(updateVehicleMileageIR);

export type CalculateDistanceBetweenParams = {
  muId: number;
  startTime: string;
  endTime: string;
};
export type CalculateDistanceBetweenResult = {
  muId: number;
  plate: string;
  startTime: string;
  endTime: string;
  actualStartTime: string;
  actualEndTime: string;
  durationHour: number;
  durationMinute: number;
  durationSecond: number;
  totalDistance: number;
};

const calculateDistanceBetweenIR: any = {
  usedParamSet: { muId: true, startTime: true, endTime: true },
  params: [],
  statement: `WITH location_data AS (SELECT mu_id, data_time, ROW_NUMBER() OVER (ORDER BY data_time) as rn, LAG(data_time) OVER (ORDER BY data_time) as prev_time FROM vehicle_locations WHERE mu_id = $1 AND data_time >= $2 AND data_time <= $3) SELECT $1 as "muId", v.plate, $2 as "startTime", $3 as "endTime", COALESCE(MIN(vl.data_time), $2) as "actualStartTime", COALESCE(MAX(vl.data_time), $3) as "actualEndTime", COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/3600, 0) as "durationHour", COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/60, 0) as "durationMinute", COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time))), 0) as "durationSecond" FROM vehicles v LEFT JOIN vehicle_locations vl ON v.mu_id = vl.mu_id AND vl.data_time >= $2 AND vl.data_time <= $3 WHERE v.mu_id = $1 GROUP BY v.plate`,
};

export const calculateDistanceBetween = new PreparedQuery<
  CalculateDistanceBetweenParams,
  CalculateDistanceBetweenResult
>(calculateDistanceBetweenIR);
