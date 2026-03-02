import { IsString, IsOptional } from 'class-validator';

export class CreateMedicamentoDto {
  @IsString()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsOptional()
  presentacion?: string;
}
