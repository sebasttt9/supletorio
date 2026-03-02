import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { DoctoresService } from './doctores.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Controller('doctores')
export class DoctoresController {
  constructor(private readonly doctoresService: DoctoresService) {}

  @Post()
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.doctoresService.create(createDoctorDto);
  }

  @Get()
  findAll() {
    return this.doctoresService.findAll();
  }

  @Get('reportes/por-pacientes')
  doctoresPorPacientes(
    @Query('minPacientes') minPacientes?: string,
    @Query('fechaInicio') fechaInicio?: string,
    @Query('fechaFin') fechaFin?: string,
  ) {
    return this.doctoresService.doctoresPorPacientes(
      minPacientes ? parseInt(minPacientes) : 1,
      fechaInicio,
      fechaFin,
    );
  }

  @Get('reportes/sin-medicamentos')
  doctoresSinMedicamentos() {
    return this.doctoresService.doctoresSinMedicamentos();
  }

  @Get('reportes/promedio-medicamentos')
  promedioMedicamentosPorCita() {
    return this.doctoresService.promedioMedicamentosPorCita();
  }

  @Get('reportes/citas-por-especialidad')
  citasPorEspecialidadYDoctor() {
    return this.doctoresService.citasPorEspecialidadYDoctor();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.doctoresService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDoctorDto: UpdateDoctorDto) {
    return this.doctoresService.update(+id, updateDoctorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.doctoresService.remove(+id);
  }
}
