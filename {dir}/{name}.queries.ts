/** Types generated for queries found in "src/modules/integrations/queries.sql" */
import { PreparedQuery } from '@pgtyped/query';

/** Query 'InsertCarControlCommand' is invalid, so its result is assigned type 'never' */
export type IInsertCarControlCommandResult = never;

/** Query 'InsertCarControlCommand' is invalid, so its parameters are assigned type 'never' */
export type IInsertCarControlCommandParams = never;

const insertCarControlCommandIR: any = {"usedParamSet":{"outboundId":true,"muId":true,"command":true,"state":true,"message":true},"params":[{"name":"outboundId","required":true,"transform":{"type":"scalar"},"locs":[{"a":87,"b":98}]},{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":101,"b":106}]},{"name":"command","required":true,"transform":{"type":"scalar"},"locs":[{"a":109,"b":117}]},{"name":"state","required":true,"transform":{"type":"scalar"},"locs":[{"a":120,"b":126}]},{"name":"message","required":false,"transform":{"type":"scalar"},"locs":[{"a":129,"b":136}]}],"statement":"INSERT INTO car_control_commands (outbound_id, mu_id, command, state, message)\nVALUES (:outboundId!, :muId!, :command!, :state!, :message)\nRETURNING id, outbound_id as \"outboundId\", mu_id as \"muId\", command, state, status,\n         process_time as \"processTime\", insert_time as \"insertTime\", message, cause,\n         created_at as \"createdAt\""};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO car_control_commands (outbound_id, mu_id, command, state, message)
 * VALUES (:outboundId!, :muId!, :command!, :state!, :message)
 * RETURNING id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
 *          process_time as "processTime", insert_time as "insertTime", message, cause,
 *          created_at as "createdAt"
 * ```
 */
export const insertCarControlCommand = new PreparedQuery<IInsertCarControlCommandParams,IInsertCarControlCommandResult>(insertCarControlCommandIR);


/** Query 'GetLatestCarControlCommand' is invalid, so its result is assigned type 'never' */
export type IGetLatestCarControlCommandResult = never;

/** Query 'GetLatestCarControlCommand' is invalid, so its parameters are assigned type 'never' */
export type IGetLatestCarControlCommandParams = never;

const getLatestCarControlCommandIR: any = {"usedParamSet":{"muId":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":237,"b":242}]}],"statement":"SELECT id, outbound_id as \"outboundId\", mu_id as \"muId\", command, state, status,\n       process_time as \"processTime\", insert_time as \"insertTime\", message, cause,\n       created_at as \"createdAt\"\nFROM car_control_commands\nWHERE mu_id = :muId!\nORDER BY insert_time DESC\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
 *        process_time as "processTime", insert_time as "insertTime", message, cause,
 *        created_at as "createdAt"
 * FROM car_control_commands
 * WHERE mu_id = :muId!
 * ORDER BY insert_time DESC
 * LIMIT 1
 * ```
 */
export const getLatestCarControlCommand = new PreparedQuery<IGetLatestCarControlCommandParams,IGetLatestCarControlCommandResult>(getLatestCarControlCommandIR);


/** Query 'UpdateCarControlStatus' is invalid, so its result is assigned type 'never' */
export type IUpdateCarControlStatusResult = never;

/** Query 'UpdateCarControlStatus' is invalid, so its parameters are assigned type 'never' */
export type IUpdateCarControlStatusParams = never;

const updateCarControlStatusIR: any = {"usedParamSet":{"status":true,"processTime":true,"cause":true,"outboundId":true},"params":[{"name":"status","required":true,"transform":{"type":"scalar"},"locs":[{"a":41,"b":48}]},{"name":"processTime","required":false,"transform":{"type":"scalar"},"locs":[{"a":66,"b":77}]},{"name":"cause","required":false,"transform":{"type":"scalar"},"locs":[{"a":88,"b":93}]},{"name":"outboundId","required":true,"transform":{"type":"scalar"},"locs":[{"a":115,"b":126}]}],"statement":"UPDATE car_control_commands\nSET status = :status!, process_time = :processTime, cause = :cause\nWHERE outbound_id = :outboundId!\nRETURNING id, outbound_id as \"outboundId\", mu_id as \"muId\", command, state, status,\n         process_time as \"processTime\", insert_time as \"insertTime\", message, cause"};

/**
 * Query generated from SQL:
 * ```
 * UPDATE car_control_commands
 * SET status = :status!, process_time = :processTime, cause = :cause
 * WHERE outbound_id = :outboundId!
 * RETURNING id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
 *          process_time as "processTime", insert_time as "insertTime", message, cause
 * ```
 */
export const updateCarControlStatus = new PreparedQuery<IUpdateCarControlStatusParams,IUpdateCarControlStatusResult>(updateCarControlStatusIR);


/** Query 'InsertVehicleLocation' is invalid, so its result is assigned type 'never' */
export type IInsertVehicleLocationResult = never;

/** Query 'InsertVehicleLocation' is invalid, so its parameters are assigned type 'never' */
export type IInsertVehicleLocationParams = never;

const insertVehicleLocationIR: any = {"usedParamSet":{"muId":true,"longitude":true,"latitude":true,"altitude":true,"speed":true,"engineStatus":true,"ignitionStatus":true,"batteryLevel":true,"mainSupplyVoltage":true,"state":true,"city":true,"town":true,"quarter":true,"way":true,"gpsDataCounter":true,"operationMode":true,"emergencyMode":true,"dataTime":true,"gpsTime":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":267,"b":272}]},{"name":"longitude","required":true,"transform":{"type":"scalar"},"locs":[{"a":275,"b":285}]},{"name":"latitude","required":true,"transform":{"type":"scalar"},"locs":[{"a":288,"b":297}]},{"name":"altitude","required":false,"transform":{"type":"scalar"},"locs":[{"a":300,"b":308}]},{"name":"speed","required":false,"transform":{"type":"scalar"},"locs":[{"a":311,"b":316}]},{"name":"engineStatus","required":false,"transform":{"type":"scalar"},"locs":[{"a":319,"b":331}]},{"name":"ignitionStatus","required":false,"transform":{"type":"scalar"},"locs":[{"a":334,"b":348}]},{"name":"batteryLevel","required":false,"transform":{"type":"scalar"},"locs":[{"a":353,"b":365}]},{"name":"mainSupplyVoltage","required":false,"transform":{"type":"scalar"},"locs":[{"a":368,"b":385}]},{"name":"state","required":false,"transform":{"type":"scalar"},"locs":[{"a":388,"b":393}]},{"name":"city","required":false,"transform":{"type":"scalar"},"locs":[{"a":396,"b":400}]},{"name":"town","required":false,"transform":{"type":"scalar"},"locs":[{"a":403,"b":407}]},{"name":"quarter","required":false,"transform":{"type":"scalar"},"locs":[{"a":410,"b":417}]},{"name":"way","required":false,"transform":{"type":"scalar"},"locs":[{"a":420,"b":423}]},{"name":"gpsDataCounter","required":false,"transform":{"type":"scalar"},"locs":[{"a":428,"b":442}]},{"name":"operationMode","required":false,"transform":{"type":"scalar"},"locs":[{"a":445,"b":458}]},{"name":"emergencyMode","required":false,"transform":{"type":"scalar"},"locs":[{"a":461,"b":474}]},{"name":"dataTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":477,"b":486}]},{"name":"gpsTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":489,"b":497}]}],"statement":"INSERT INTO vehicle_locations (\n  mu_id, longitude, latitude, altitude, speed, engine_status, ignition_status,\n  battery_level, main_supply_voltage, state, city, town, quarter, way,\n  gps_data_counter, operation_mode, emergency_mode, data_time, gps_time\n)\nVALUES (\n  :muId!, :longitude!, :latitude!, :altitude, :speed, :engineStatus, :ignitionStatus,\n  :batteryLevel, :mainSupplyVoltage, :state, :city, :town, :quarter, :way,\n  :gpsDataCounter, :operationMode, :emergencyMode, :dataTime!, :gpsTime!\n)\nON CONFLICT (mu_id, data_time)\nDO UPDATE SET\n  longitude = EXCLUDED.longitude,\n  latitude = EXCLUDED.latitude,\n  altitude = EXCLUDED.altitude,\n  speed = EXCLUDED.speed,\n  engine_status = EXCLUDED.engine_status,\n  ignition_status = EXCLUDED.ignition_status,\n  battery_level = EXCLUDED.battery_level,\n  main_supply_voltage = EXCLUDED.main_supply_voltage,\n  state = EXCLUDED.state,\n  city = EXCLUDED.city,\n  town = EXCLUDED.town,\n  quarter = EXCLUDED.quarter,\n  way = EXCLUDED.way,\n  gps_data_counter = EXCLUDED.gps_data_counter,\n  operation_mode = EXCLUDED.operation_mode,\n  emergency_mode = EXCLUDED.emergency_mode,\n  gps_time = EXCLUDED.gps_time\nRETURNING id"};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO vehicle_locations (
 *   mu_id, longitude, latitude, altitude, speed, engine_status, ignition_status,
 *   battery_level, main_supply_voltage, state, city, town, quarter, way,
 *   gps_data_counter, operation_mode, emergency_mode, data_time, gps_time
 * )
 * VALUES (
 *   :muId!, :longitude!, :latitude!, :altitude, :speed, :engineStatus, :ignitionStatus,
 *   :batteryLevel, :mainSupplyVoltage, :state, :city, :town, :quarter, :way,
 *   :gpsDataCounter, :operationMode, :emergencyMode, :dataTime!, :gpsTime!
 * )
 * ON CONFLICT (mu_id, data_time)
 * DO UPDATE SET
 *   longitude = EXCLUDED.longitude,
 *   latitude = EXCLUDED.latitude,
 *   altitude = EXCLUDED.altitude,
 *   speed = EXCLUDED.speed,
 *   engine_status = EXCLUDED.engine_status,
 *   ignition_status = EXCLUDED.ignition_status,
 *   battery_level = EXCLUDED.battery_level,
 *   main_supply_voltage = EXCLUDED.main_supply_voltage,
 *   state = EXCLUDED.state,
 *   city = EXCLUDED.city,
 *   town = EXCLUDED.town,
 *   quarter = EXCLUDED.quarter,
 *   way = EXCLUDED.way,
 *   gps_data_counter = EXCLUDED.gps_data_counter,
 *   operation_mode = EXCLUDED.operation_mode,
 *   emergency_mode = EXCLUDED.emergency_mode,
 *   gps_time = EXCLUDED.gps_time
 * RETURNING id
 * ```
 */
export const insertVehicleLocation = new PreparedQuery<IInsertVehicleLocationParams,IInsertVehicleLocationResult>(insertVehicleLocationIR);


/** Query 'GetLatestVehicleLocation' is invalid, so its result is assigned type 'never' */
export type IGetLatestVehicleLocationResult = never;

/** Query 'GetLatestVehicleLocation' is invalid, so its parameters are assigned type 'never' */
export type IGetLatestVehicleLocationParams = never;

const getLatestVehicleLocationIR: any = {"usedParamSet":{"muId":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":488,"b":493}]}],"statement":"SELECT id, mu_id as \"muId\", longitude, latitude, altitude, speed,\n       engine_status as \"engine\", ignition_status as \"ignition\",\n       battery_level as \"batteryLevel\", main_supply_voltage as \"mainSupplyVoltage\",\n       state, city, town, quarter, way, gps_data_counter as \"gpsDataCounter\",\n       operation_mode as \"operationMode\", emergency_mode as \"emergencyMode\",\n       data_time as \"dataTime\", gps_time as \"gpsTime\", created_at as \"createdAt\"\nFROM vehicle_locations\nWHERE mu_id = :muId!\nORDER BY data_time DESC\nLIMIT 1"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, mu_id as "muId", longitude, latitude, altitude, speed,
 *        engine_status as "engine", ignition_status as "ignition",
 *        battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage",
 *        state, city, town, quarter, way, gps_data_counter as "gpsDataCounter",
 *        operation_mode as "operationMode", emergency_mode as "emergencyMode",
 *        data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt"
 * FROM vehicle_locations
 * WHERE mu_id = :muId!
 * ORDER BY data_time DESC
 * LIMIT 1
 * ```
 */
export const getLatestVehicleLocation = new PreparedQuery<IGetLatestVehicleLocationParams,IGetLatestVehicleLocationResult>(getLatestVehicleLocationIR);


/** Query 'GetVehicleLocationsBetween' is invalid, so its result is assigned type 'never' */
export type IGetVehicleLocationsBetweenResult = never;

/** Query 'GetVehicleLocationsBetween' is invalid, so its parameters are assigned type 'never' */
export type IGetVehicleLocationsBetweenParams = never;

const getVehicleLocationsBetweenIR: any = {"usedParamSet":{"muId":true,"startTime":true,"endTime":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":488,"b":493}]},{"name":"startTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":514,"b":524}]},{"name":"endTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":545,"b":553}]}],"statement":"SELECT id, mu_id as \"muId\", longitude, latitude, altitude, speed,\n       engine_status as \"engine\", ignition_status as \"ignition\",\n       battery_level as \"batteryLevel\", main_supply_voltage as \"mainSupplyVoltage\",\n       state, city, town, quarter, way, gps_data_counter as \"gpsDataCounter\",\n       operation_mode as \"operationMode\", emergency_mode as \"emergencyMode\",\n       data_time as \"dataTime\", gps_time as \"gpsTime\", created_at as \"createdAt\"\nFROM vehicle_locations\nWHERE mu_id = :muId!\n  AND data_time >= :startTime!\n  AND data_time <= :endTime!\nORDER BY data_time"};

/**
 * Query generated from SQL:
 * ```
 * SELECT id, mu_id as "muId", longitude, latitude, altitude, speed,
 *        engine_status as "engine", ignition_status as "ignition",
 *        battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage",
 *        state, city, town, quarter, way, gps_data_counter as "gpsDataCounter",
 *        operation_mode as "operationMode", emergency_mode as "emergencyMode",
 *        data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt"
 * FROM vehicle_locations
 * WHERE mu_id = :muId!
 *   AND data_time >= :startTime!
 *   AND data_time <= :endTime!
 * ORDER BY data_time
 * ```
 */
export const getVehicleLocationsBetween = new PreparedQuery<IGetVehicleLocationsBetweenParams,IGetVehicleLocationsBetweenResult>(getVehicleLocationsBetweenIR);


/** Query 'GetVehicleTotalMileage' is invalid, so its result is assigned type 'never' */
export type IGetVehicleTotalMileageResult = never;

/** Query 'GetVehicleTotalMileage' is invalid, so its parameters are assigned type 'never' */
export type IGetVehicleTotalMileageParams = never;

const getVehicleTotalMileageIR: any = {"usedParamSet":{"muId":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":95,"b":100}]}],"statement":"SELECT COALESCE(SUM(total_distance), 0) as \"totalDistance\"\nFROM vehicle_activity\nWHERE mu_id = :muId!"};

/**
 * Query generated from SQL:
 * ```
 * SELECT COALESCE(SUM(total_distance), 0) as "totalDistance"
 * FROM vehicle_activity
 * WHERE mu_id = :muId!
 * ```
 */
export const getVehicleTotalMileage = new PreparedQuery<IGetVehicleTotalMileageParams,IGetVehicleTotalMileageResult>(getVehicleTotalMileageIR);


/** Query 'UpdateVehicleMileage' is invalid, so its result is assigned type 'never' */
export type IUpdateVehicleMileageResult = never;

/** Query 'UpdateVehicleMileage' is invalid, so its parameters are assigned type 'never' */
export type IUpdateVehicleMileageParams = never;

const updateVehicleMileageIR: any = {"usedParamSet":{"muId":true,"totalDistance":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":74,"b":79}]},{"name":"totalDistance","required":true,"transform":{"type":"scalar"},"locs":[{"a":82,"b":96}]}],"statement":"INSERT INTO vehicle_activity (mu_id, total_distance, last_update)\nVALUES (:muId!, :totalDistance!, NOW())\nON CONFLICT (mu_id)\nDO UPDATE SET\n  total_distance = EXCLUDED.total_distance,\n  last_update = NOW()\nRETURNING id, mu_id as \"muId\", total_distance as \"totalDistance\",\n         last_update as \"lastUpdate\", created_at as \"createdAt\""};

/**
 * Query generated from SQL:
 * ```
 * INSERT INTO vehicle_activity (mu_id, total_distance, last_update)
 * VALUES (:muId!, :totalDistance!, NOW())
 * ON CONFLICT (mu_id)
 * DO UPDATE SET
 *   total_distance = EXCLUDED.total_distance,
 *   last_update = NOW()
 * RETURNING id, mu_id as "muId", total_distance as "totalDistance",
 *          last_update as "lastUpdate", created_at as "createdAt"
 * ```
 */
export const updateVehicleMileage = new PreparedQuery<IUpdateVehicleMileageParams,IUpdateVehicleMileageResult>(updateVehicleMileageIR);


/** Query 'CalculateDistanceBetween' is invalid, so its result is assigned type 'never' */
export type ICalculateDistanceBetweenResult = never;

/** Query 'CalculateDistanceBetween' is invalid, so its parameters are assigned type 'never' */
export type ICalculateDistanceBetweenParams = never;

const calculateDistanceBetweenIR: any = {"usedParamSet":{"muId":true,"startTime":true,"endTime":true},"params":[{"name":"muId","required":true,"transform":{"type":"scalar"},"locs":[{"a":208,"b":213},{"a":290,"b":295},{"a":1055,"b":1060}]},{"name":"startTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":236,"b":246},{"a":321,"b":331},{"a":405,"b":415},{"a":943,"b":953}]},{"name":"endTime","required":true,"transform":{"type":"scalar"},"locs":[{"a":269,"b":277},{"a":351,"b":359},{"a":470,"b":478},{"a":977,"b":985}]}],"statement":"WITH location_data AS (\n  SELECT\n    mu_id,\n    data_time,\n    ROW_NUMBER() OVER (ORDER BY data_time) as rn,\n    LAG(data_time) OVER (ORDER BY data_time) as prev_time\n  FROM vehicle_locations\n  WHERE mu_id = :muId!\n    AND data_time >= :startTime!\n    AND data_time <= :endTime!\n)\nSELECT\n  :muId! as \"muId\",\n  v.plate,\n  :startTime! as \"startTime\",\n  :endTime! as \"endTime\",\n  COALESCE(MIN(vl.data_time), :startTime!) as \"actualStartTime\",\n  COALESCE(MAX(vl.data_time), :endTime!) as \"actualEndTime\",\n  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/3600, 0) as \"durationHour\",\n  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/60, 0) as \"durationMinute\",\n  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time))), 0) as \"durationSecond\",\n  COALESCE(SUM(va.total_distance), 0) as \"totalDistance\"\nFROM vehicles v\nLEFT JOIN vehicle_locations vl ON v.mu_id = vl.mu_id\n  AND vl.data_time >= :startTime!\n  AND vl.data_time <= :endTime!\nLEFT JOIN vehicle_activity va ON v.mu_id = va.mu_id\nWHERE v.mu_id = :muId!\nGROUP BY v.plate"};

/**
 * Query generated from SQL:
 * ```
 * WITH location_data AS (
 *   SELECT
 *     mu_id,
 *     data_time,
 *     ROW_NUMBER() OVER (ORDER BY data_time) as rn,
 *     LAG(data_time) OVER (ORDER BY data_time) as prev_time
 *   FROM vehicle_locations
 *   WHERE mu_id = :muId!
 *     AND data_time >= :startTime!
 *     AND data_time <= :endTime!
 * )
 * SELECT
 *   :muId! as "muId",
 *   v.plate,
 *   :startTime! as "startTime",
 *   :endTime! as "endTime",
 *   COALESCE(MIN(vl.data_time), :startTime!) as "actualStartTime",
 *   COALESCE(MAX(vl.data_time), :endTime!) as "actualEndTime",
 *   COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/3600, 0) as "durationHour",
 *   COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/60, 0) as "durationMinute",
 *   COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time))), 0) as "durationSecond",
 *   COALESCE(SUM(va.total_distance), 0) as "totalDistance"
 * FROM vehicles v
 * LEFT JOIN vehicle_locations vl ON v.mu_id = vl.mu_id
 *   AND vl.data_time >= :startTime!
 *   AND vl.data_time <= :endTime!
 * LEFT JOIN vehicle_activity va ON v.mu_id = va.mu_id
 * WHERE v.mu_id = :muId!
 * GROUP BY v.plate
 * ```
 */
export const calculateDistanceBetween = new PreparedQuery<ICalculateDistanceBetweenParams,ICalculateDistanceBetweenResult>(calculateDistanceBetweenIR);


