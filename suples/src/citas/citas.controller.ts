import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { CitasService } from './citas.service';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  create(@Body() createCitaDto: CreateCitaDto) {
    return this.citasService.create(createCitaDto);
  }

  @Get()
  findAll() {
    return this.citasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.citasService.findOne(+id);
  }

  @Get('paciente/:pacienteId')
  historialPaciente(@Param('pacienteId') pacienteId: string) {
    return this.citasService.historialPaciente(+pacienteId);
  }

  @Get('especialidad/:especialidadId/medicamento/:medicamentoId')
  citasEspecialidadConMedicamento(
    @Param('especialidadId') especialidadId: string,
    @Param('medicamentoId') medicamentoId: string,
  ) {
    return this.citasService.citasEspecialidadConMedicamento(
      +especialidadId,
      +medicamentoId,
    );
  }

  @Patch('actualizar-masivo')
  actualizarEstadoMasivo(
    @Query('fecha') fecha: string,
    @Query('estado') estado: string,
  ) {
    return this.citasService.actualizarEstadoMasivo(fecha, estado);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCitaDto: UpdateCitaDto) {
    return this.citasService.update(+id, updateCitaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.citasService.remove(+id);
  }
}
