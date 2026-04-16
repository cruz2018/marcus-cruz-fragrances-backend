import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class RegisterDto {
  // User email address (unique).
  @IsEmail()
  @ApiProperty({ example: 'lux@marcuscruz.com' })
  email: string;

  // Plaintext password (min 8 chars, at least one letter and one number).
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @ApiProperty({ minLength: 8, example: 'StrongPass123' })
  password: string;

  // Optional first name.
  @IsOptional()
  @IsNotEmpty()
  @ApiPropertyOptional({ example: 'Marcus' })
  firstName?: string;

  // Optional last name.
  @IsOptional()
  @IsNotEmpty()
  @ApiPropertyOptional({ example: 'Cruz' })
  lastName?: string;
}
