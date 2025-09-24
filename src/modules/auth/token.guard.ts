import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { Request } from 'express';
import { Pool } from 'pg';
import { PG_POOL } from '../../libs/database/database.module';
import { getCompanyByToken } from '../companies/queries';

@Injectable()
export class TokenAuthGuard implements CanActivate {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<Request & { company?: any }>();

    const token = this.extractToken(req);
    if (!token) {
      throw new UnauthorizedException('Missing API token');
    }

    const rows = await getCompanyByToken.run({ token }, this.pool);
    if (!rows || rows.length === 0) {
      throw new UnauthorizedException('Invalid API token');
    }

    req.company = rows[0];
    return true;
  }

  private extractToken(req: Request): string | null {
    const headerMobiliz = req.header('Mobiliz-Token');
    if (headerMobiliz) return headerMobiliz;

    const headerApi = req.header('X-Api-Token') || req.header('x-api-token');
    if (headerApi) return headerApi;

    const auth = req.header('authorization') || req.header('Authorization');
    if (auth && auth.startsWith('Bearer ')) return auth.slice(7);

    return null;
  }
}
