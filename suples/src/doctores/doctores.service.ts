import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class DoctoresService {
  constructor(private prisma: PrismaService) { }

  async create(createDoctorDto: CreateDoctorDto) {
    // Validar que la especialidad existe
    const especialidad = await this.prisma.especialidad.findUnique({
      where: { id: createDoctorDto.especialidadId },
    });

    if (!especialidad) {
      throw new NotFoundException(
        `La especialidad con ID ${createDoctorDto.especialidadId} no existe`,
      );
    }

    try {
      return await this.prisma.doctor.create({
        data: createDoctorDto,
        include: {
          especialidad: true,
          citas: true,
          usuario: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `Ya existe un doctor con este ${targetField?.[0] || 'campo'}: ${createDoctorDto[targetField?.[0]] || 'valor'}`,
          );
        }
      }
      throw error;
    }
  }


  findAll() {
    return this.prisma.doctor.findMany({
      include: {
        especialidad: true,
        citas: true,
        usuario: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.doctor.findUnique({
      where: { id },
      include: {
        especialidad: true,
        citas: true,
        usuario: true,
      },
    });
  }

  // Req 2: Listar doctores que han atendido más de X pacientes en un rango de fechas
  async doctoresPorPacientes(
    minPacientes: number = 1,
    fechaInicio?: string,
    fechaFin?: string,
  ) {
    const citasWhere = fechaInicio && fechaFin
      ? {
        fecha: {
          gte: new Date(fechaInicio),
          lte: new Date(fechaFin),
        },
        estado: 'completada',
      }
      : {
        estado: 'completada',
      };

    const doctores = await this.prisma.doctor.findMany({
      include: {
        especialidad: true,
        citas: {
          where: citasWhere,
        },
      },
    });

    // Filtrar doctores que tengan más de X pacientes únicos
    return doctores
      .map((doctor) => {
        const pacientesUnicos = new Set(
          doctor.citas.map((cita) => cita.pacienteId),
        );
        return {
          ...doctor,
          totalPacientesUnicos: pacientesUnicos.size,
          totalCitas: doctor.citas.length,
        };
      })
      .filter((doctor) => doctor.totalPacientesUnicos > minPacientes);
  }

  // Req 8: Listar doctores que no han recetado medicamentos en el último mes
  async doctoresSinMedicamentos() {
    const hace30Dias = new Date();
    hace30Dias.setDate(hace30Dias.getDate() - 30);

    const doctoresConMedicamentos = await this.prisma.cita.findMany({
      where: {
        fecha: {
          gte: hace30Dias,
        },
        receta: {
          is: {
            medicamentos: {
              some: {},
            },
          },
        },
      },
      select: {
        doctorId: true,
      },
      distinct: ['doctorId'],
    });

    const doctorIdsConMedicamentos = doctoresConMedicamentos.map(
      (c) => c.doctorId,
    );

    return this.prisma.doctor.findMany({
      where: {
        id: {
          notIn: doctorIdsConMedicamentos,
        },
      },
      include: {
        especialidad: true,
        citas: {
          where: {
            fecha: {
              gte: hace30Dias,
            },
          },
        },
      },
    });
  }

  // Req 9: Obtener promedio de medicamentos por cita para cada doctor
  async promedioMedicamentosPorCita() {
    const doctores = await this.prisma.doctor.findMany({
      include: {
        citas: {
          include: {
            receta: {
              include: {
                medicamentos: true,
              },
            },
          },
        },
        especialidad: true,
      },
    });

    return doctores.map((doctor) => {
      const totalMedicamentos = doctor.citas.reduce((acc, cita) => {
        if (cita.receta) {
          return acc + cita.receta.medicamentos.length;
        }
        return acc;
      }, 0);

      const citasConReceta = doctor.citas.filter((c) => c.receta).length;

      return {
        ...doctor,
        totalMedicamentos,
        totalCitas: doctor.citas.length,
        citasConReceta,
        promedioMedicamentosPorCita:
          doctor.citas.length > 0 ? totalMedicamentos / doctor.citas.length : 0,
      };
    });
  }

  // Req 7: Total de citas por especialidad y por doctor
  async citasPorEspecialidadYDoctor() {
    const doctores = await this.prisma.doctor.findMany({
      include: {
        especialidad: true,
        citas: true,
      },
    });

    const resultado = {};

    doctores.forEach((doctor) => {
      if (!resultado[doctor.especialidad.nombre]) {
        resultado[doctor.especialidad.nombre] = {
          especialidad: doctor.especialidad.nombre,
          totalCitas: 0,
          doctores: [],
        };
      }

      const doctorInfo = {
        doctorId: doctor.id,
        nombre: `${doctor.nombre} ${doctor.apellido}`,
        citasTotales: doctor.citas.length,
      };

      resultado[doctor.especialidad.nombre].doctores.push(doctorInfo);
      resultado[doctor.especialidad.nombre].totalCitas += doctor.citas.length;
    });

    return Object.values(resultado);
  }

  update(id: number, updateDoctorDto: UpdateDoctorDto) {
    return this.prisma.doctor.update({
      where: { id },
      data: updateDoctorDto,
      include: {
        especialidad: true,
        citas: true,
        usuario: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.doctor.delete({
      where: { id },
    });
  }
}
