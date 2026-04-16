import { Controller, Get, UseGuards, NotFoundException, Param } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { LoginLogService } from '../common/services/login-log.service';

@Controller('admin/login-loggar')
export class LoginLogController {
  constructor(private readonly loginLogService: LoginLogService) {}

  // Hämtar alla inloggningsloggar
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async findAll() {
    return this.loginLogService.findAll();
  }

  // Hämta inloggningsloggar för en specifik e-postadress
  @Get('email/:email')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async findByEmail(@Param('email') email: string) {
    return this.loginLogService.findByEmail(email);
  }
  
  // Hämtar en specifik inloggningslogg via ID
  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  async findOne(@Param('id') id: string) {
    const log = await this.loginLogService.findById(id);
    if (!log) {
      throw new NotFoundException('Login log not found');
    }
    return log;
  }
}
