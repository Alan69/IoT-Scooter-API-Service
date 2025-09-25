import { Inject, Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PG_POOL } from '../../libs/database/database.module';
import { Pool } from 'pg';
import { IoTGatewayService } from '../../libs/iot-gateway/iot-gateway.service';
import { VehiclesService } from '../vehicles/vehicles.service';
import { ThrottleQueueService } from '../../libs/throttle/throttle.service';
import { CarControlCommandDto } from './dto/car-control-command.dto';
import {
  insertCarControlCommand,
  getLatestCarControlCommand,
  GetLatestCarControlCommandResult,
  updateCarControlStatus,
  insertVehicleLocation,
  getLatestVehicleLocation,
  GetLatestVehicleLocationResult,
  getVehicleTotalMileage,
  calculateDistanceBetween,
  CalculateDistanceBetweenResult,
} from './queries';

export interface CarControlResponse {
  success: boolean;
  type: 'SUCCESS' | 'ERROR';
  message: string | null;
  result: number | null;
  errors: null;
}

export interface CarControlStatusResponse {
  success: boolean;
  type: string;
  message: string | null;
  result: {
    outboundId: number;
    muId: number;
    status: 'R' | 'S' | 'O' | 'N';
    processTime: string | null;
    insertTime: string;
    message: any;
    cause: 'E' | 'Z' | null;
    groupId: null;
    groupDesc: null;
    commandDesc: null;
  } | null;
  errors: null;
}

export interface VehicleLocation {
  companyId: number;
  companyName: string;
  fleetId: number;
  fleetName: string;
  groupId: number;
  groupName: string;
  muId: number;
  networkId: string;
  plate: string;
  speed: number;
  longitude: number;
  latitude: number;
  altitude: number;
  engine: 'I' | 'A';
  ignition: 'I' | 'A';
  mainSupplyVoltage: number;
  batteryLevel: number;
  dataTime: string;
  gpsTime: string;
  state: 'STATE_STOPPED' | 'STATE_STARTED';
  city: string;
  town: string;
  quarter: string;
  way: string;
  sea: null;
  country: null;
  operationMode: null;
  emergencyMode: 'I';
  gpsDataCounter: number;
}

export interface DistanceResponse {
  success: boolean;
  type: 'SUCCESS';
  message: null;
  result: {
    muId: number;
    plate: string;
    startTime: string;
    endTime: string;
    startDistance: number;
    endDistance: number;
    durationSecond: number;
    distance: number;
  };
  errors: null;
}

@Injectable()
export class IntegrationsService {
  private readonly logger = new Logger(IntegrationsService.name);

  constructor(
    @Inject(PG_POOL) private readonly pool: Pool,
    private readonly iotGatewayService: IoTGatewayService,
    private readonly vehiclesService: VehiclesService,
    private readonly throttleService: ThrottleQueueService,
  ) {}

  async sendCarControl(
    command: CarControlCommandDto,
    companyId: number,
  ): Promise<CarControlResponse> {
    return this.throttleService.enqueue(`company_${companyId}`, async () => {
      try {
        // Verify vehicle exists and belongs to company
        const vehicle = await this.vehiclesService.findByMuId(command.muId);
        if (!vehicle || vehicle.companyId !== companyId) {
          return {
            success: false,
            type: 'ERROR',
            message: 'notfound.vehicle.error',
            result: null,
            errors: null,
          };
        }

        // Generate outbound ID
        const outboundId = Date.now();

        // Create command record
        await insertCarControlCommand.run(
          {
            outboundId,
            muId: command.muId,
            command: command.command,
            state: command.state,
            message: {
              venid: 'iot-gateway',
              sw: vehicle.softwareVersion,
              netid: vehicle.networkId || '',
              num: vehicle.muId,
              swid: vehicle.hardwareVersion,
              message: `immobilizer(state=${command.state})`,
              hw: vehicle.hardwareVersion,
            },
          },
          this.pool,
        );

        // Send command to IoT Gateway
        const iotResult = await this.iotGatewayService.sendEngineControl({
          vehicleId: command.muId,
          action: command.state === 'on' ? 'start' : 'stop',
        });

        if (iotResult.success) {
          // Update command status to Sent
          await updateCarControlStatus.run(
            {
              outboundId,
              status: 'S',
              processTime: new Date().toISOString(),
              cause: null,
            },
            this.pool,
          );

          return {
            success: true,
            type: 'SUCCESS',
            message: null,
            result: outboundId,
            errors: null,
          };
        } else {
          // Update command status to Error
          await updateCarControlStatus.run(
            {
              outboundId,
              status: 'N',
              processTime: new Date().toISOString(),
              cause: 'E',
            },
            this.pool,
          );

          return {
            success: false,
            type: 'ERROR',
            message: 'Failed to send command to IoT Gateway',
            result: null,
            errors: null,
          };
        }
      } catch (error) {
        this.logger.error(
          `Error sending car control command: ${error.message}`,
          error.stack,
        );
        return {
          success: false,
          type: 'ERROR',
          message: 'Internal server error',
          result: null,
          errors: null,
        };
      }
    });
  }

  async getCarControlStatus(
    muId: number,
    companyId: number,
  ): Promise<CarControlStatusResponse> {
    try {
      // Verify vehicle exists and belongs to company
      const vehicle = await this.vehiclesService.findByMuId(muId);
      if (!vehicle || vehicle.companyId !== companyId) {
        return {
          success: false,
          type: 'ERROR',
          message: 'Vehicle not found',
          result: null,
          errors: null,
        };
      }

      // Get latest command
      const commands = await getLatestCarControlCommand.run(
        { muId },
        this.pool,
      );
      if (!commands || commands.length === 0) {
        return {
          success: false,
          type: 'ERROR',
          message: 'Command not found',
          result: null,
          errors: null,
        };
      }

      const command = commands[0] as GetLatestCarControlCommandResult;

      return {
        success: true,
        type: 'SUCCESS',
        message: null,
        result: {
          outboundId: command.outboundId,
          muId: command.muId,
          status: command.status as 'R' | 'S' | 'O' | 'N',
          processTime: command.processTime,
          insertTime: command.insertTime,
          message: command.message,
          cause: command.cause as 'E' | 'Z' | null,
          groupId: null,
          groupDesc: null,
          commandDesc: null,
        },
        errors: null,
      };
    } catch (error) {
      this.logger.error(
        `Error getting car control status: ${error.message}`,
        error.stack,
      );
      return {
        success: false,
        type: 'ERROR',
        message: 'Internal server error',
        result: null,
        errors: null,
      };
    }
  }

  async getVehicleLocations(
    muId: number | null,
    companyId: number,
  ): Promise<{ success: boolean; result: VehicleLocation[] }> {
    try {
      let vehicles: any[] = [];

      if (muId) {
        // Get specific vehicle
        const vehicle = await this.vehiclesService.findByMuId(muId);
        if (!vehicle || vehicle.companyId !== companyId) {
          return { success: false, result: [] };
        }
        vehicles = [vehicle];
      } else {
        // Get all vehicles for company
        vehicles = await this.vehiclesService.findByCompanyId(companyId);
      }

      const locations: VehicleLocation[] = [];

      for (const vehicle of vehicles) {
        // Get latest sensor data from IoT Gateway
        const sensorData = await this.iotGatewayService.getCurrentSensorData(
          vehicle.muId,
        );

        if (sensorData) {
          // Save location data to database
          await insertVehicleLocation.run(
            {
              muId: vehicle.muId,
              longitude: sensorData.location.lng,
              latitude: sensorData.location.lat,
              altitude: sensorData.altitude || 0,
              speed: sensorData.speed || 0,
              engineStatus: sensorData.engine ? 'A' : 'I',
              ignitionStatus: sensorData.ignition ? 'A' : 'I',
              batteryLevel: sensorData.battery,
              mainSupplyVoltage: sensorData.voltage,
              state: sensorData.engine ? 'STATE_STARTED' : 'STATE_STOPPED',
              city: sensorData.city || '',
              town: sensorData.town || '',
              quarter: sensorData.quarter || '',
              way: sensorData.way || '',
              gpsDataCounter: 0,
              operationMode: null,
              emergencyMode: 'I',
              dataTime: sensorData.timestamp.toISOString(),
              gpsTime: sensorData.timestamp.toISOString(),
            },
            this.pool,
          );

          // Format as Mobiliz-compatible response
          locations.push({
            companyId: vehicle.companyId || 0,
            companyName: vehicle.companyName || '',
            fleetId: vehicle.fleetId || 0,
            fleetName: vehicle.fleetName || '',
            groupId: vehicle.groupId || 0,
            groupName: vehicle.groupName || '',
            muId: vehicle.muId,
            networkId: vehicle.networkId || '',
            plate: vehicle.plate,
            speed: sensorData.speed || 0,
            longitude: sensorData.location.lng,
            latitude: sensorData.location.lat,
            altitude: sensorData.altitude || 0,
            engine: sensorData.engine ? 'A' : 'I',
            ignition: sensorData.ignition ? 'A' : 'I',
            mainSupplyVoltage: sensorData.voltage,
            batteryLevel: sensorData.battery,
            dataTime: sensorData.timestamp.toISOString(),
            gpsTime: sensorData.timestamp.toISOString(),
            state: sensorData.engine ? 'STATE_STARTED' : 'STATE_STOPPED',
            city: sensorData.city || '',
            town: sensorData.town || '',
            quarter: sensorData.quarter || '',
            way: sensorData.way || '',
            sea: null,
            country: null,
            operationMode: null,
            emergencyMode: 'I',
            gpsDataCounter: 0,
          });
        }
      }

      return { success: true, result: locations };
    } catch (error) {
      this.logger.error(
        `Error getting vehicle locations: ${error.message}`,
        error.stack,
      );
      return { success: false, result: [] };
    }
  }

  async getDistanceBetween(
    muId: number,
    startTime: string,
    endTime: string,
    companyId: number,
  ): Promise<DistanceResponse> {
    try {
      // Verify vehicle exists and belongs to company
      const vehicle = await this.vehiclesService.findByMuId(muId);
      if (!vehicle || vehicle.companyId !== companyId) {
        throw new NotFoundException('Vehicle not found');
      }

      // Calculate distance (simplified - in real implementation would use GPS coordinates)
      const result = await calculateDistanceBetween.run(
        { muId, startTime, endTime },
        this.pool,
      );

      const data = result[0] as CalculateDistanceBetweenResult;

      return {
        success: true,
        type: 'SUCCESS',
        message: null,
        result: {
          muId,
          plate: data.plate || vehicle.plate,
          startTime,
          endTime,
          startDistance: 0, // Would calculate from odometer data
          endDistance: data.totalDistance || 0,
          durationSecond: Math.floor(data.durationSecond || 0),
          distance: data.totalDistance || 0,
        },
        errors: null,
      };
    } catch (error) {
      this.logger.error(
        `Error calculating distance: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async getTotalMileage(
    muId: number,
    companyId: number,
  ): Promise<{ success: boolean; result: VehicleLocation[] }> {
    try {
      // Verify vehicle exists and belongs to company
      const vehicle = await this.vehiclesService.findByMuId(muId);
      if (!vehicle || vehicle.companyId !== companyId) {
        return { success: false, result: [] };
      }

      // Get total mileage
      const mileageResult = await getVehicleTotalMileage.run(
        { muId },
        this.pool,
      );
      const totalDistance = mileageResult[0]?.totalDistance || 0;

      // Get latest location data
      const locationData = await getLatestVehicleLocation.run(
        { muId },
        this.pool,
      );
      if (!locationData || locationData.length === 0) {
        return { success: false, result: [] };
      }

      const location = locationData[0] as GetLatestVehicleLocationResult;

      // Return in the same format as locations endpoint with total distance
      const result: VehicleLocation = {
        companyId: vehicle.companyId || 0,
        companyName: vehicle.companyName || '',
        fleetId: vehicle.fleetId || 0,
        fleetName: vehicle.fleetName || '',
        groupId: vehicle.groupId || 0,
        groupName: vehicle.groupName || '',
        muId: vehicle.muId,
        networkId: vehicle.networkId || '',
        plate: vehicle.plate,
        speed: location.speed,
        longitude: location.longitude,
        latitude: location.latitude,
        altitude: location.altitude,
        engine: location.engine as 'I' | 'A',
        ignition: location.ignition as 'I' | 'A',
        mainSupplyVoltage: location.mainSupplyVoltage,
        batteryLevel: totalDistance, // Use totalDistance for battery level as per Mobiliz spec
        dataTime: location.dataTime,
        gpsTime: location.gpsTime,
        state: location.state as 'STATE_STOPPED' | 'STATE_STARTED',
        city: location.city,
        town: location.town,
        quarter: location.quarter,
        way: location.way,
        sea: null,
        country: null,
        operationMode: location.operationMode as null,
        emergencyMode: location.emergencyMode as 'I',
        gpsDataCounter: location.gpsDataCounter,
      };

      return { success: true, result: [result] };
    } catch (error) {
      this.logger.error(
        `Error getting total mileage: ${error.message}`,
        error.stack,
      );
      return { success: false, result: [] };
    }
  }
}
