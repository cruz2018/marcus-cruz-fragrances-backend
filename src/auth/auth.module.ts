import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { StringValue } from 'ms';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { LoginLogModule } from '../common/services/login-log.module';

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        // Pull JWT expiry and secret from environment variables.
        const expiresIn = (configService.get<string>('JWT_EXPIRES_IN') ?? '7d') as StringValue;
        return {
          secret: configService.getOrThrow<string>('JWT_SECRET'),
          signOptions: { expiresIn },
        };
      },
    }),
    LoginLogModule,
  ],
  // AuthService handles register/login; JwtStrategy validates tokens.
  providers: [AuthService, JwtStrategy],
  // AuthController exposes /auth endpoints.
  controllers: [AuthController],
  // Export JwtModule so other modules can use it.
  exports: [JwtModule],
})
export class AuthModule {}
