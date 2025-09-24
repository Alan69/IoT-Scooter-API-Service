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
        await pool.query(`
          CREATE TABLE IF NOT EXISTS companies (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            api_token VARCHAR(255) UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
          );
        `);
        return pool;
      },
    },
  ],
  exports: [PG_POOL],
})
export class DatabaseModule {}
