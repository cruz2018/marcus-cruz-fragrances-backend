import { Module } from '@nestjs/common';
import { LoginLogService } from './login-log.service';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [LoginLogService],
  exports: [LoginLogService],
})
export class LoginLogModule {}
