import { Body, Controller, Post, HttpCode } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  // Inject the service that handles authentication logic.
  constructor(private readonly authService: AuthService) {}

  // POST /api/auth/register
  // Public endpoint to create a new user account.
  @Post('register')
  @Public()
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User registered' })
  @ApiResponse({ status: 409, description: 'Email already in use' })
  register(@Body() dto: RegisterDto) {
    // Delegate to AuthService.
    return this.authService.register(dto);
  }

  // POST /api/auth/login
  // Public endpoint to log in and receive a JWT token.
  @Post('login')
  @Public()
  @ApiOperation({ summary: 'Login and receive JWT' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @HttpCode(200)
  login(@Body() dto: LoginDto) {
    // Delegate to AuthService.
    return this.authService.login(dto);
  }
}
