import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface EngineControlRequest {
  vehicleId: number;
  action: 'start' | 'stop';
}

export interface EngineControlResponse {
  success: boolean;
  commandId?: string;
  error?: string;
}

export interface SensorData {
  location: {
    lat: number;
    lng: number;
  };
  battery: number; // 0-100
  engine: boolean;
  ignition: boolean;
  voltage: number;
  timestamp: Date;
  altitude?: number;
  speed?: number;
  city?: string;
  town?: string;
  quarter?: string;
  way?: string;
}

@Injectable()
export class IoTGatewayService {
  private readonly logger = new Logger(IoTGatewayService.name);
  private readonly baseUrl: string;
  private readonly apiKey: string;

  // Mock data storage for demo purposes
  private mockSensorData = new Map<number, SensorData>();
  private commandQueue = new Map<
    string,
    {
      status: 'pending' | 'completed' | 'failed';
      vehicleId: number;
      action: 'start' | 'stop';
    }
  >();

  constructor(private configService: ConfigService) {
    this.baseUrl = this.configService.get<string>(
      'IOT_GATEWAY_BASE_URL',
      'http://localhost:3001',
    );
    this.apiKey = this.configService.get<string>(
      'IOT_GATEWAY_API_KEY',
      'demo-key',
    );

    // Initialize mock data for demo vehicles
    this.initializeMockData();
  }

  private initializeMockData() {
    // Mock data for demo vehicles
    const mockVehicles = [
      {
        vehicleId: 1001,
        data: {
          location: { lat: 41.0082, lng: 28.9784 }, // Istanbul
          battery: 85,
          engine: false,
          ignition: false,
          voltage: 12.8,
          timestamp: new Date(),
          altitude: 50,
          speed: 0,
          city: 'Istanbul',
          town: 'Fatih',
          quarter: 'Sultanahmet',
          way: 'Divan Yolu Cd.',
        },
      },
      {
        vehicleId: 1002,
        data: {
          location: { lat: 40.7589, lng: -73.9851 }, // New York
          battery: 92,
          engine: true,
          ignition: true,
          voltage: 13.2,
          timestamp: new Date(),
          altitude: 10,
          speed: 25,
          city: 'New York',
          town: 'Manhattan',
          quarter: 'Midtown',
          way: '5th Avenue',
        },
      },
    ];

    mockVehicles.forEach(({ vehicleId, data }) => {
      this.mockSensorData.set(vehicleId, data);
    });

    this.logger.log('IoT Gateway mock data initialized');
  }

  async sendEngineControl(
    request: EngineControlRequest,
  ): Promise<EngineControlResponse> {
    try {
      this.logger.log(
        `Sending engine control command: ${request.action} for vehicle ${request.vehicleId}`,
      );

      // In a real implementation, this would make an HTTP call to the IoT Gateway
      // For now, we'll simulate the response

      const commandId = `cmd_${Date.now()}_${request.vehicleId}`;

      // Simulate async processing
      setTimeout(() => {
        this.commandQueue.set(commandId, {
          status: 'completed',
          vehicleId: request.vehicleId,
          action: request.action,
        });

        // Update mock sensor data based on command
        const currentData = this.mockSensorData.get(request.vehicleId);
        if (currentData) {
          currentData.engine = request.action === 'start';
          currentData.ignition = request.action === 'start';
          currentData.timestamp = new Date();
          if (request.action === 'start') {
            currentData.speed = Math.floor(Math.random() * 60) + 10; // Random speed 10-70 km/h
          } else {
            currentData.speed = 0;
          }
        }
      }, 2000); // 2 second delay to simulate processing

      // Initially set as pending
      this.commandQueue.set(commandId, {
        status: 'pending',
        vehicleId: request.vehicleId,
        action: request.action,
      });

      return {
        success: true,
        commandId,
      };
    } catch (error) {
      this.logger.error(
        `Failed to send engine control command: ${error.message}`,
        error.stack,
      );
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async getCommandStatus(
    commandId: string,
  ): Promise<{ status: 'pending' | 'completed' | 'failed'; details?: any }> {
    const command = this.commandQueue.get(commandId);
    if (!command) {
      return { status: 'failed', details: 'Command not found' };
    }

    return {
      status: command.status,
      details: command,
    };
  }

  async getCurrentSensorData(vehicleId: number): Promise<SensorData | null> {
    try {
      this.logger.log(`Fetching sensor data for vehicle ${vehicleId}`);

      // In a real implementation, this would make an HTTP call to the IoT Gateway
      // For now, return mock data

      const data = this.mockSensorData.get(vehicleId);
      if (!data) {
        this.logger.warn(`No sensor data found for vehicle ${vehicleId}`);
        return null;
      }

      // Update timestamp to current time
      data.timestamp = new Date();

      // Simulate some variation in data
      data.battery = Math.max(
        0,
        Math.min(100, data.battery + (Math.random() - 0.5) * 2),
      );
      data.voltage = 12.5 + Math.random() * 1.5;

      return data;
    } catch (error) {
      this.logger.error(
        `Failed to get sensor data for vehicle ${vehicleId}: ${error.message}`,
        error.stack,
      );
      return null;
    }
  }

  async getMultipleSensorData(
    vehicleIds: number[],
  ): Promise<Map<number, SensorData>> {
    const results = new Map<number, SensorData>();

    for (const vehicleId of vehicleIds) {
      const data = await this.getCurrentSensorData(vehicleId);
      if (data) {
        results.set(vehicleId, data);
      }
    }

    return results;
  }

  // Method to simulate real-time data updates (for testing)
  simulateDataUpdate(vehicleId: number, updates: Partial<SensorData>) {
    const currentData = this.mockSensorData.get(vehicleId);
    if (currentData) {
      Object.assign(currentData, updates);
      currentData.timestamp = new Date();
      this.logger.log(`Simulated data update for vehicle ${vehicleId}`);
    }
  }
}
