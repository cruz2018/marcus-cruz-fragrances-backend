import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, MinLength } from 'class-validator';

export class LoginDto {
  // User email address.
  @IsEmail()
  @ApiProperty({ example: 'lux@marcuscruz.com' })
  email: string;

  // Plaintext password for login.
  @MinLength(8)
  @ApiProperty({ minLength: 8, example: 'StrongPass123' })
  password: string;
}
