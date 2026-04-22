import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginLogService } from '../common/services/login-log.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from '../common/types/jwt-payload';

@Injectable()
export class AuthService {
  // PrismaService talks to the DB; JwtService signs tokens.
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly loginLogService: LoginLogService,
  ) {}

  async register(dto: RegisterDto) {
    // Extra manual validation for password strength (at least one letter and one number)
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(dto.password)) {
      throw new ConflictException('Password must be at least 8 characters and contain both letters and numbers');
    }

    // Check if the email is already taken.
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    // Hash the password before storing it.
    const passwordHash = await bcrypt.hash(dto.password, 10);

    // Create the user in the database.
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName,
      },
    });
    // Log user creation for debugging
    console.log('User created:', user.email, user.id);

    return this.signToken(user.id, user.email, user.role);
  }

  async login(dto: LoginDto, ip?: string) {
    // Find the user by email.
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    let success = false;
    if (!user || !user.isActive) {
      await this.loginLogService.logLoginAttempt(dto.email, false, ip);
      throw new UnauthorizedException('Invalid credentials');
    }

    // Compare password with stored hash.
    const isValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isValid) {
      await this.loginLogService.logLoginAttempt(dto.email, false, ip);
      throw new UnauthorizedException('Invalid credentials');
    }

    success = true;
    await this.loginLogService.logLoginAttempt(dto.email, true, ip);
    // Return a signed JWT token.
    return this.signToken(user.id, user.email, user.role);
  }

  private signToken(userId: string, email: string, role: string) {
    // Build JWT payload used by guards.
    const payload: JwtPayload = { sub: userId, email, role: role as JwtPayload['role'] };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
