import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';

export class CreateDoctorDto {
  @IsString()
  nombre: string;

  @IsString()
  apellido: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsEmail()
  email: string;

  @IsNumber()
  especialidadId: number;
}
