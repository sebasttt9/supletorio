import { IsString, IsOptional, IsDateString, IsNumber } from 'class-validator';

export class CreateCitaDto {
  @IsDateString()
  fecha: string;

  @IsString()
  hora: string;

  @IsString()
  @IsOptional()
  motivo?: string;

  @IsString()
  @IsOptional()
  estado?: string;

  @IsNumber()
  pacienteId: number;

  @IsNumber()
  doctorId: number;
}
