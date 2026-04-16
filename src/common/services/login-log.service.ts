import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LoginLogService {
  constructor(private readonly prisma: PrismaService) {}

  async logLoginAttempt(email: string, success: boolean, ip?: string) {
    return this.prisma.loginLog.create({
      data: {
        email,
        success,
        ip,
        timestamp: new Date(),
      },
    });
  }

  // Hämtar alla inloggningsloggar
  async findAll() {
    return this.prisma.loginLog.findMany({
      orderBy: { timestamp: 'desc' }
    });
  }

  async findByEmail(email: string) {
    return this.prisma.loginLog.findMany({
      where: { email },
      orderBy: { timestamp: 'desc' }
    });
  }
  
  async findById(id: string) {
    return this.prisma.loginLog.findUnique({
      where: { id },
    });
  }
}
