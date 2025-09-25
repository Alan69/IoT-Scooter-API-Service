/* @name InsertVehicle */
INSERT INTO vehicles (
  mu_id, company_id, fleet_id, group_id, plate, network_id, gsm_number,
  brand_name, model_name, vehicle_label, iot_gateway_endpoint,
  vehicle_type_id, vehicle_sub_type_id, protocol_version, software_version,
  hardware_version, frst_data_time, brand_id
)
VALUES (
  :muId!, :companyId, :fleetId, :groupId, :plate!, :networkId, :gsmNumber,
  :brandName, :modelName, :vehicleLabel, :iotGatewayEndpoint,
  :vehicleTypeId, :vehicleSubTypeId, :protocolVersion, :softwareVersion,
  :hardwareVersion, :frstDataTime, :brandId
)
RETURNING id, mu_id as "muId", company_id as "companyId", fleet_id as "fleetId",
         group_id as "groupId", plate, network_id as "networkId",
         gsm_number as "gsmNumber", brand_name as "brandName",
         model_name as "modelName", vehicle_label as "vehicleLabel",
         iot_gateway_endpoint as "iotGatewayEndpoint",
         vehicle_type_id as "vehicleTypeId", vehicle_sub_type_id as "vehicleSubTypeId",
         protocol_version as "protocolVersion", software_version as "softwareVersion",
         hardware_version as "hardwareVersion", frst_data_time as "frstDataTime",
         brand_id as "brandId", created_at as "createdAt", updated_at as "updatedAt";

/* @name GetVehicleByMuId */
SELECT v.id, v.mu_id as "muId", v.company_id as "companyId", v.fleet_id as "fleetId",
       v.group_id as "groupId", v.plate, v.network_id as "networkId",
       v.gsm_number as "gsmNumber", v.brand_name as "brandName",
       v.model_name as "modelName", v.vehicle_label as "vehicleLabel",
       v.iot_gateway_endpoint as "iotGatewayEndpoint",
       v.vehicle_type_id as "vehicleTypeId", v.vehicle_sub_type_id as "vehicleSubTypeId",
       v.protocol_version as "protocolVersion", v.software_version as "softwareVersion",
       v.hardware_version as "hardwareVersion", v.frst_data_time as "frstDataTime",
       v.brand_id as "brandId", v.created_at as "createdAt", v.updated_at as "updatedAt",
       c.name as "companyName", f.name as "fleetName", g.name as "groupName"
FROM vehicles v
LEFT JOIN companies c ON v.company_id = c.id
LEFT JOIN fleets f ON v.fleet_id = f.id
LEFT JOIN groups g ON v.group_id = g.id
WHERE v.mu_id = :muId!
LIMIT 1;

/* @name GetVehiclesByCompany */
SELECT v.id, v.mu_id as "muId", v.company_id as "companyId", v.fleet_id as "fleetId",
       v.group_id as "groupId", v.plate, v.network_id as "networkId",
       v.gsm_number as "gsmNumber", v.brand_name as "brandName",
       v.model_name as "modelName", v.vehicle_label as "vehicleLabel",
       v.vehicle_type_id as "vehicleTypeId", v.vehicle_sub_type_id as "vehicleSubTypeId",
       v.protocol_version as "protocolVersion", v.software_version as "softwareVersion",
       v.hardware_version as "hardwareVersion", v.frst_data_time as "frstDataTime",
       v.brand_id as "brandId", v.created_at as "createdAt", v.updated_at as "updatedAt",
       f.name as "feetName", g.name as "groupName"
FROM vehicles v
LEFT JOIN fleets f ON v.fleet_id = f.id
LEFT JOIN groups g ON v.group_id = g.id
WHERE v.company_id = :companyId!
ORDER BY v.plate;

/* @name GetVehiclesByCompanyFiltered */
SELECT v.id, v.mu_id as "muId", v.company_id as "companyId", v.fleet_id as "fleetId",
       v.group_id as "groupId", v.plate, v.network_id as "networkId",
       v.gsm_number as "gsmNumber", v.brand_name as "brandName",
       v.model_name as "modelName", v.vehicle_label as "vehicleLabel",
       v.vehicle_type_id as "vehicleTypeId", v.vehicle_sub_type_id as "vehicleSubTypeId",
       v.protocol_version as "protocolVersion", v.software_version as "softwareVersion",
       v.hardware_version as "hardwareVersion", v.frst_data_time as "frstDataTime",
       v.brand_id as "brandId", v.created_at as "createdAt", v.updated_at as "updatedAt",
       f.name as "feetName", g.name as "groupName"
FROM vehicles v
LEFT JOIN fleets f ON v.fleet_id = f.id
LEFT JOIN groups g ON v.group_id = g.id
WHERE v.company_id = :companyId!
  AND (:feetId::integer IS NULL OR v.fleet_id = :feetId)
  AND (:groupId::integer IS NULL OR v.group_id = :groupId)
  AND (:networkId::varchar IS NULL OR v.network_id = :networkId)
  AND (:plate::varchar IS NULL OR v.plate ILIKE '%' || :plate || '%')
ORDER BY v.plate;

/* @name UpdateVehicle */
UPDATE vehicles
SET fleet_id = :fleetId, group_id = :groupId, plate = :plate,
    network_id = :networkId, gsm_number = :gsmNumber,
    brand_name = :brandName, model_name = :modelName,
    vehicle_label = :vehicleLabel, iot_gateway_endpoint = :iotGatewayEndpoint,
    vehicle_type_id = :vehicleTypeId, vehicle_sub_type_id = :vehicleSubTypeId,
    protocol_version = :protocolVersion, software_version = :softwareVersion,
    hardware_version = :hardwareVersion, frst_data_time = :frstDataTime,
    brand_id = :brandId, updated_at = NOW()
WHERE mu_id = :muId!
RETURNING id, mu_id as "muId", company_id as "companyId", fleet_id as "fleetId",
         group_id as "groupId", plate, network_id as "networkId",
         gsm_number as "gsmNumber", brand_name as "brandName",
         model_name as "modelName", vehicle_label as "vehicleLabel",
         iot_gateway_endpoint as "iotGatewayEndpoint",
         vehicle_type_id as "vehicleTypeId", vehicle_sub_type_id as "vehicleSubTypeId",
         protocol_version as "protocolVersion", software_version as "softwareVersion",
         hardware_version as "hardwareVersion", frst_data_time as "frstDataTime",
         brand_id as "brandId", created_at as "createdAt", updated_at as "updatedAt;
