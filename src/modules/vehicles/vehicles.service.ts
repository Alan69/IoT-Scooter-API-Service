import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PG_POOL } from '../../libs/database/database.module';
import { Pool } from 'pg';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import {
  insertVehicle,
  InsertVehicleResult,
  getVehicleByMuId,
  GetVehicleByMuIdResult,
  getVehiclesByCompany,
  getVehiclesByCompanyFiltered,
  updateVehicle,
  UpdateVehicleResult,
} from './queries';

export interface Vehicle {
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
  companyName?: string;
  fleetName?: string;
  groupName?: string;
}

export interface VehicleInfo {
  feetId: number;
  groupId: number;
  muId: number;
  vehicleTypeId: number;
  vehicleSubTypeId: number;
  networkId: string;
  plate: string;
  gsmNumber: string;
  protocolVersion: string;
  softwareVersion: number;
  hardwareVersion: number;
  frstDataTime: string;
  brandId: number;
  brandName: string;
  modelId: number;
  modelName: string;
  vehicleLabel: string;
}

@Injectable()
export class VehiclesService {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    const rows = await insertVehicle.run(
      {
        muId: dto.muId,
        companyId: dto.companyId,
        fleetId: dto.fleetId,
        groupId: dto.groupId,
        plate: dto.plate,
        networkId: dto.networkId,
        gsmNumber: dto.gsmNumber,
        brandName: dto.brandName,
        modelName: dto.modelName,
        vehicleLabel: dto.vehicleLabel,
        iotGatewayEndpoint: dto.iotGatewayEndpoint,
        vehicleTypeId: dto.vehicleTypeId || 1,
        vehicleSubTypeId: dto.vehicleSubTypeId || 1,
        protocolVersion: dto.protocolVersion || '1.0',
        softwareVersion: dto.softwareVersion || 1,
        hardwareVersion: dto.hardwareVersion || 1,
        frstDataTime: dto.frstDataTime,
        brandId: dto.brandId || 1,
      },
      this.pool,
    );
    const row = rows[0] as InsertVehicleResult;
    return {
      id: row.id,
      muId: row.muId,
      companyId: row.companyId,
      fleetId: row.fleetId,
      groupId: row.groupId,
      plate: row.plate,
      networkId: row.networkId,
      gsmNumber: row.gsmNumber,
      brandName: row.brandName,
      modelName: row.modelName,
      vehicleLabel: row.vehicleLabel,
      iotGatewayEndpoint: row.iotGatewayEndpoint,
      vehicleTypeId: row.vehicleTypeId,
      vehicleSubTypeId: row.vehicleSubTypeId,
      protocolVersion: row.protocolVersion,
      softwareVersion: row.softwareVersion,
      hardwareVersion: row.hardwareVersion,
      frstDataTime: row.frstDataTime,
      brandId: row.brandId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  async findByMuId(muId: number): Promise<Vehicle | null> {
    const rows = await getVehicleByMuId.run({ muId }, this.pool);
    if (!rows || rows.length === 0) {
      return null;
    }
    const row = rows[0] as GetVehicleByMuIdResult;
    return {
      id: row.id,
      muId: row.muId,
      companyId: row.companyId,
      fleetId: row.fleetId,
      groupId: row.groupId,
      plate: row.plate,
      networkId: row.networkId,
      gsmNumber: row.gsmNumber,
      brandName: row.brandName,
      modelName: row.modelName,
      vehicleLabel: row.vehicleLabel,
      iotGatewayEndpoint: row.iotGatewayEndpoint,
      vehicleTypeId: row.vehicleTypeId,
      vehicleSubTypeId: row.vehicleSubTypeId,
      protocolVersion: row.protocolVersion,
      softwareVersion: row.softwareVersion,
      hardwareVersion: row.hardwareVersion,
      frstDataTime: row.frstDataTime,
      brandId: row.brandId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      companyName: row.companyName,
      fleetName: row.fleetName,
      groupName: row.groupName,
    };
  }

  async findByCompanyId(companyId: number): Promise<Vehicle[]> {
    const rows = await getVehiclesByCompany.run({ companyId }, this.pool);
    return rows.map((row) => ({
      id: row.id,
      muId: row.muId,
      companyId: row.companyId,
      fleetId: row.fleetId,
      groupId: row.groupId,
      plate: row.plate,
      networkId: row.networkId,
      gsmNumber: row.gsmNumber,
      brandName: row.brandName,
      modelName: row.modelName,
      vehicleLabel: row.vehicleLabel,
      iotGatewayEndpoint: row.iotGatewayEndpoint,
      vehicleTypeId: row.vehicleTypeId,
      vehicleSubTypeId: row.vehicleSubTypeId,
      protocolVersion: row.protocolVersion,
      softwareVersion: row.softwareVersion,
      hardwareVersion: row.hardwareVersion,
      frstDataTime: row.frstDataTime,
      brandId: row.brandId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      fleetName: row.feetName,
      groupName: row.groupName,
    }));
  }

  async findByCompanyFiltered(
    companyId: number,
    filters: {
      feetId?: number;
      groupId?: number;
      networkId?: string;
      plate?: string;
    },
  ): Promise<Vehicle[]> {
    const rows = await getVehiclesByCompanyFiltered.run(
      {
        companyId,
        feetId: filters.feetId || null,
        groupId: filters.groupId || null,
        networkId: filters.networkId || null,
        plate: filters.plate || null,
      },
      this.pool,
    );
    return rows.map((row) => ({
      id: row.id,
      muId: row.muId,
      companyId: row.companyId,
      fleetId: row.fleetId,
      groupId: row.groupId,
      plate: row.plate,
      networkId: row.networkId,
      gsmNumber: row.gsmNumber,
      brandName: row.brandName,
      modelName: row.modelName,
      vehicleLabel: row.vehicleLabel,
      iotGatewayEndpoint: row.iotGatewayEndpoint,
      vehicleTypeId: row.vehicleTypeId,
      vehicleSubTypeId: row.vehicleSubTypeId,
      protocolVersion: row.protocolVersion,
      softwareVersion: row.softwareVersion,
      hardwareVersion: row.hardwareVersion,
      frstDataTime: row.frstDataTime,
      brandId: row.brandId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      fleetName: row.feetName,
      groupName: row.groupName,
    }));
  }

  async update(muId: number, dto: UpdateVehicleDto): Promise<Vehicle> {
    const rows = await updateVehicle.run(
      {
        muId,
        fleetId: dto.fleetId,
        groupId: dto.groupId,
        plate: dto.plate,
        networkId: dto.networkId,
        gsmNumber: dto.gsmNumber,
        brandName: dto.brandName,
        modelName: dto.modelName,
        vehicleLabel: dto.vehicleLabel,
        iotGatewayEndpoint: dto.iotGatewayEndpoint,
        vehicleTypeId: dto.vehicleTypeId || 1,
        vehicleSubTypeId: dto.vehicleSubTypeId || 1,
        protocolVersion: dto.protocolVersion || '1.0',
        softwareVersion: dto.softwareVersion || 1,
        hardwareVersion: dto.hardwareVersion || 1,
        frstDataTime: dto.frstDataTime,
        brandId: dto.brandId || 1,
      },
      this.pool,
    );
    if (!rows || rows.length === 0) {
      throw new NotFoundException(`Vehicle with muId ${muId} not found`);
    }
    const row = rows[0] as UpdateVehicleResult;
    return {
      id: row.id,
      muId: row.muId,
      companyId: row.companyId,
      fleetId: row.fleetId,
      groupId: row.groupId,
      plate: row.plate,
      networkId: row.networkId,
      gsmNumber: row.gsmNumber,
      brandName: row.brandName,
      modelName: row.modelName,
      vehicleLabel: row.vehicleLabel,
      iotGatewayEndpoint: row.iotGatewayEndpoint,
      vehicleTypeId: row.vehicleTypeId,
      vehicleSubTypeId: row.vehicleSubTypeId,
      protocolVersion: row.protocolVersion,
      softwareVersion: row.softwareVersion,
      hardwareVersion: row.hardwareVersion,
      frstDataTime: row.frstDataTime,
      brandId: row.brandId,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    };
  }

  // Convert internal Vehicle to Mobiliz-compatible VehicleInfo format
  vehicleToVehicleInfo(vehicle: Vehicle): VehicleInfo {
    return {
      feetId: vehicle.fleetId || 0,
      groupId: vehicle.groupId || 0,
      muId: vehicle.muId,
      vehicleTypeId: vehicle.vehicleTypeId,
      vehicleSubTypeId: vehicle.vehicleSubTypeId,
      networkId: vehicle.networkId || '',
      plate: vehicle.plate,
      gsmNumber: vehicle.gsmNumber || '',
      protocolVersion: vehicle.protocolVersion,
      softwareVersion: vehicle.softwareVersion,
      hardwareVersion: vehicle.hardwareVersion,
      frstDataTime: vehicle.frstDataTime || '',
      brandId: vehicle.brandId,
      brandName: vehicle.brandName || '',
      modelId: vehicle.vehicleTypeId, // Using vehicleTypeId as modelId for compatibility
      modelName: vehicle.modelName || '',
      vehicleLabel: vehicle.vehicleLabel || '',
    };
  }
}
