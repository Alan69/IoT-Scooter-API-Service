import { Global, Module } from '@nestjs/common';
import { TokenAuthGuard } from './token.guard';

@Global()
@Module({
  providers: [TokenAuthGuard],
  exports: [TokenAuthGuard],
})
export class AuthModule {}
