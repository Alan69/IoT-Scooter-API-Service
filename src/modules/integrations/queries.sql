/* @name InsertCarControlCommand */
INSERT INTO car_control_commands (outbound_id, mu_id, command, state, message)
VALUES (:outboundId!, :muId!, :command!, :state!, :message)
RETURNING id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
         process_time as "processTime", insert_time as "insertTime", message, cause,
         created_at as "createdAt";

/* @name GetLatestCarControlCommand */
SELECT id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
       process_time as "processTime", insert_time as "insertTime", message, cause,
       created_at as "createdAt"
FROM car_control_commands
WHERE mu_id = :muId!
ORDER BY insert_time DESC
LIMIT 1;

/* @name UpdateCarControlStatus */
UPDATE car_control_commands
SET status = :status!, process_time = :processTime, cause = :cause
WHERE outbound_id = :outboundId!
RETURNING id, outbound_id as "outboundId", mu_id as "muId", command, state, status,
         process_time as "processTime", insert_time as "insertTime", message, cause;

/* @name InsertVehicleLocation */
INSERT INTO vehicle_locations (
  mu_id, longitude, latitude, altitude, speed, engine_status, ignition_status,
  battery_level, main_supply_voltage, state, city, town, quarter, way,
  gps_data_counter, operation_mode, emergency_mode, data_time, gps_time
)
VALUES (
  :muId!, :longitude!, :latitude!, :altitude, :speed, :engineStatus, :ignitionStatus,
  :batteryLevel, :mainSupplyVoltage, :state, :city, :town, :quarter, :way,
  :gpsDataCounter, :operationMode, :emergencyMode, :dataTime!, :gpsTime!
)
ON CONFLICT (mu_id, data_time)
DO UPDATE SET
  longitude = EXCLUDED.longitude,
  latitude = EXCLUDED.latitude,
  altitude = EXCLUDED.altitude,
  speed = EXCLUDED.speed,
  engine_status = EXCLUDED.engine_status,
  ignition_status = EXCLUDED.ignition_status,
  battery_level = EXCLUDED.battery_level,
  main_supply_voltage = EXCLUDED.main_supply_voltage,
  state = EXCLUDED.state,
  city = EXCLUDED.city,
  town = EXCLUDED.town,
  quarter = EXCLUDED.quarter,
  way = EXCLUDED.way,
  gps_data_counter = EXCLUDED.gps_data_counter,
  operation_mode = EXCLUDED.operation_mode,
  emergency_mode = EXCLUDED.emergency_mode,
  gps_time = EXCLUDED.gps_time
RETURNING id;

/* @name GetLatestVehicleLocation */
SELECT id, mu_id as "muId", longitude, latitude, altitude, speed,
       engine_status as "engine", ignition_status as "ignition",
       battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage",
       state, city, town, quarter, way, gps_data_counter as "gpsDataCounter",
       operation_mode as "operationMode", emergency_mode as "emergencyMode",
       data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt"
FROM vehicle_locations
WHERE mu_id = :muId!
ORDER BY data_time DESC
LIMIT 1;

/* @name GetVehicleLocationsBetween */
SELECT id, mu_id as "muId", longitude, latitude, altitude, speed,
       engine_status as "engine", ignition_status as "ignition",
       battery_level as "batteryLevel", main_supply_voltage as "mainSupplyVoltage",
       state, city, town, quarter, way, gps_data_counter as "gpsDataCounter",
       operation_mode as "operationMode", emergency_mode as "emergencyMode",
       data_time as "dataTime", gps_time as "gpsTime", created_at as "createdAt"
FROM vehicle_locations
WHERE mu_id = :muId!
  AND data_time >= :startTime!
  AND data_time <= :endTime!
ORDER BY data_time;

/* @name GetVehicleTotalMileage */
SELECT COALESCE(SUM(total_distance), 0) as "totalDistance"
FROM vehicle_activity
WHERE mu_id = :muId!;

/* @name UpdateVehicleMileage */
INSERT INTO vehicle_activity (mu_id, total_distance, last_update)
VALUES (:muId!, :totalDistance!, NOW())
ON CONFLICT (mu_id)
DO UPDATE SET
  total_distance = EXCLUDED.total_distance,
  last_update = NOW()
RETURNING id, mu_id as "muId", total_distance as "totalDistance",
         last_update as "lastUpdate", created_at as "createdAt";

/* @name CalculateDistanceBetween */
WITH location_data AS (
  SELECT
    mu_id,
    data_time,
    ROW_NUMBER() OVER (ORDER BY data_time) as rn,
    LAG(data_time) OVER (ORDER BY data_time) as prev_time
  FROM vehicle_locations
  WHERE mu_id = :muId!
    AND data_time >= :startTime!
    AND data_time <= :endTime!
)
SELECT
  :muId! as "muId",
  v.plate,
  :startTime! as "startTime",
  :endTime! as "endTime",
  COALESCE(MIN(vl.data_time), :startTime!) as "actualStartTime",
  COALESCE(MAX(vl.data_time), :endTime!) as "actualEndTime",
  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/3600, 0) as "durationHour",
  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time)))/60, 0) as "durationMinute",
  COALESCE(EXTRACT(EPOCH FROM (MAX(vl.data_time) - MIN(vl.data_time))), 0) as "durationSecond",
  COALESCE(SUM(va.total_distance), 0) as "totalDistance"
FROM vehicles v
LEFT JOIN vehicle_locations vl ON v.mu_id = vl.mu_id
  AND vl.data_time >= :startTime!
  AND vl.data_time <= :endTime!
LEFT JOIN vehicle_activity va ON v.mu_id = va.mu_id
WHERE v.mu_id = :muId!
GROUP BY v.plate;
