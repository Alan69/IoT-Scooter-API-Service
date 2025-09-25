import { IsString, IsOptional, IsNumber, IsInt, Min, Max } from 'class-validator';

export class CreateVehicleDto {
  @IsInt()
  muId: number;

  @IsOptional()
  @IsInt()
  companyId?: number;

  @IsOptional()
  @IsInt()
  fleetId?: number;

  @IsOptional()
  @IsInt()
  groupId?: number;

  @IsString()
  plate: string;

  @IsOptional()
  @IsString()
  networkId?: string;

  @IsOptional()
  @IsString()
  gsmNumber?: string;

  @IsOptional()
  @IsString()
  brandName?: string;

  @IsOptional()
  @IsString()
  modelName?: string;

  @IsOptional()
  @IsString()
  vehicleLabel?: string;

  @IsOptional()
  @IsString()
  iotGatewayEndpoint?: string;

  @IsOptional()
  @IsInt()
  vehicleTypeId?: number = 1;

  @IsOptional()
  @IsInt()
  vehicleSubTypeId?: number = 1;

  @IsOptional()
  @IsString()
  protocolVersion?: string = '1.0';

  @IsOptional()
  @IsInt()
  softwareVersion?: number = 1;

  @IsOptional()
  @IsInt()
  hardwareVersion?: number = 1;

  @IsOptional()
  @IsString()
  frstDataTime?: string;

  @IsOptional()
  @IsInt()
  brandId?: number = 1;
}
