import { IsString, IsEmail, IsOptional, IsNumber } from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  username: string;

  @IsString()
  password: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  rol?: string;

  @IsNumber()
  @IsOptional()
  doctorId?: number;
}
