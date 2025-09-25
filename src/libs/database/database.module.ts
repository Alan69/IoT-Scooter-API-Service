import { Global, Module } from '@nestjs/common';
import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      useFactory: async () => {
        const connectionString =
          process.env.DATABASE_URL ||
          'postgresql://postgres:postgres@localhost:5433/iot_scooter_api';
        const pool = new Pool({ connectionString });
        // Create all necessary tables
        await pool.query(`
          -- Companies table
          CREATE TABLE IF NOT EXISTS companies (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            api_token VARCHAR(255) UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );

          -- Fleets table (groups of vehicles within companies)
          CREATE TABLE IF NOT EXISTS fleets (
            id SERIAL PRIMARY KEY,
            company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
            name VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );

          -- Groups table (sub-groups within fleets)
          CREATE TABLE IF NOT EXISTS groups (
            id SERIAL PRIMARY KEY,
            fleet_id INTEGER REFERENCES fleets(id) ON DELETE CASCADE,
            name VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );

          -- Vehicles table (scooters)
          CREATE TABLE IF NOT EXISTS vehicles (
            id SERIAL PRIMARY KEY,
            mu_id INTEGER UNIQUE NOT NULL,  -- Main ID for API compatibility
            company_id INTEGER REFERENCES companies(id),
            fleet_id INTEGER REFERENCES fleets(id),
            group_id INTEGER REFERENCES groups(id),
            plate VARCHAR(50) NOT NULL,     -- License plate/vehicle number
            network_id VARCHAR(50),
            gsm_number VARCHAR(20),
            brand_name VARCHAR(100),
            model_name VARCHAR(100),
            vehicle_label VARCHAR(255),
            iot_gateway_endpoint VARCHAR(255), -- IoT Gateway endpoint for this vehicle
            vehicle_type_id INTEGER DEFAULT 1,
            vehicle_sub_type_id INTEGER DEFAULT 1,
            protocol_version VARCHAR(20) DEFAULT '1.0',
            software_version INTEGER DEFAULT 1,
            hardware_version INTEGER DEFAULT 1,
            frst_data_time TIMESTAMP, -- First data timestamp
            brand_id INTEGER DEFAULT 1,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );

          -- Car control commands (engine start/stop)
          CREATE TABLE IF NOT EXISTS car_control_commands (
            id SERIAL PRIMARY KEY,
            outbound_id INTEGER UNIQUE NOT NULL,
            mu_id INTEGER REFERENCES vehicles(mu_id),
            command VARCHAR(50) NOT NULL,   -- 'immobilizer'
            state VARCHAR(10) NOT NULL,     -- 'on', 'off'
            status CHAR(1) DEFAULT 'R',     -- R=Ready, S=Sent, O=OK, N=NotOK
            process_time TIMESTAMP,
            insert_time TIMESTAMP DEFAULT NOW(),
            message JSONB,                  -- Detailed command info
            cause CHAR(1),                  -- E=Error, Z=?
            created_at TIMESTAMP DEFAULT NOW()
          );

          -- Vehicle locations and sensor data
          CREATE TABLE IF NOT EXISTS vehicle_locations (
            id SERIAL PRIMARY KEY,
            mu_id INTEGER REFERENCES vehicles(mu_id),
            longitude DECIMAL(10, 7) NOT NULL,
            latitude DECIMAL(10, 7) NOT NULL,
            altitude DECIMAL(8, 2),
            speed INTEGER DEFAULT 0,
            engine_status CHAR(1) DEFAULT 'I',    -- I=Inactive, A=Active
            ignition_status CHAR(1) DEFAULT 'I',  -- I=Inactive, A=Active
            battery_level INTEGER DEFAULT 0,      -- 0-100
            main_supply_voltage DECIMAL(5, 3),
            state VARCHAR(20) DEFAULT 'STATE_STOPPED',
            city VARCHAR(100),
            town VARCHAR(100),
            quarter VARCHAR(100),
            way VARCHAR(255),
            gps_data_counter INTEGER DEFAULT 0,
            operation_mode VARCHAR(20),
            emergency_mode CHAR(1) DEFAULT 'I',
            data_time TIMESTAMP NOT NULL,
            gps_time TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
          );

          -- Vehicle activity and mileage tracking
          CREATE TABLE IF NOT EXISTS vehicle_activity (
            id SERIAL PRIMARY KEY,
            mu_id INTEGER REFERENCES vehicles(mu_id),
            total_distance DECIMAL(10, 3) DEFAULT 0, -- Total km
            last_update TIMESTAMP DEFAULT NOW(),
            created_at TIMESTAMP DEFAULT NOW()
          );

          -- Create indexes for better performance
          CREATE INDEX IF NOT EXISTS idx_vehicle_locations_mu_id ON vehicle_locations(mu_id);
          CREATE INDEX IF NOT EXISTS idx_vehicle_locations_data_time ON vehicle_locations(data_time);
          CREATE INDEX IF NOT EXISTS idx_car_control_commands_mu_id ON car_control_commands(mu_id);
          CREATE INDEX IF NOT EXISTS idx_car_control_commands_status ON car_control_commands(status);
          CREATE INDEX IF NOT EXISTS idx_vehicle_activity_mu_id ON vehicle_activity(mu_id);
        `);
        return pool;
      },
    },
  ],
  exports: [PG_POOL],
})
export class DatabaseModule {}
