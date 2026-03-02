import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateRecetaDto {
  @IsNumber()
  citaId: number;

  @IsString()
  @IsOptional()
  observaciones?: string;
}
