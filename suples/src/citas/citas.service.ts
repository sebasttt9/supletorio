import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class CitasService {
  constructor(private prisma: PrismaService) {}

  async create(createCitaDto: CreateCitaDto) {
    // Validar que paciente existe
    const paciente = await this.prisma.paciente.findUnique({
      where: { id: createCitaDto.pacienteId },
    });

    if (!paciente) {
      throw new NotFoundException(
        `El paciente con ID ${createCitaDto.pacienteId} no existe`,
      );
    }

    // Validar que doctor existe
    const doctor = await this.prisma.doctor.findUnique({
      where: { id: createCitaDto.doctorId },
    });

    if (!doctor) {
      throw new NotFoundException(
        `El doctor con ID ${createCitaDto.doctorId} no existe`,
      );
    }

    // Convertir fecha a Date si es string
    const data = {
      ...createCitaDto,
      fecha: typeof createCitaDto.fecha === 'string' 
        ? new Date(createCitaDto.fecha) 
        : createCitaDto.fecha,
    };

    try {
      return await this.prisma.cita.create({
        data,
        include: {
          paciente: true,
          doctor: {
            include: {
              especialidad: true,
            },
          },
          receta: {
            include: {
              medicamentos: {
                include: {
                  medicamento: true,
                },
              },
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new BadRequestException(
            'Ya existe una cita para este paciente en la misma fecha y hora',
          );
        }
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.cita.findMany({
      include: {
        paciente: true,
        doctor: {
          include: {
            especialidad: true,
          },
        },
        receta: {
          include: {
            medicamentos: {
              include: {
                medicamento: true,
              },
            },
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.cita.findUnique({
      where: { id },
      include: {
        paciente: true,
        doctor: {
          include: {
            especialidad: true,
          },
        },
        receta: {
          include: {
            medicamentos: {
              include: {
                medicamento: true,
              },
            },
          },
        },
      },
    });
  }

  // Req 1: Obtener historial de citas de un paciente
  async historialPaciente(pacienteId: number) {
    return this.prisma.cita.findMany({
      where: { pacienteId },
      include: {
        paciente: true,
        doctor: {
          include: {
            especialidad: true,
          },
        },
        receta: {
          include: {
            medicamentos: {
              include: {
                medicamento: true,
              },
            },
          },
        },
      },
      orderBy: { fecha: 'desc' },
    });
  }

  // Req 3: Buscar citas de una especialidad con medicamento específico
  async citasEspecialidadConMedicamento(
    especialidadId: number,
    medicamentoId: number,
  ) {
    return this.prisma.cita.findMany({
      where: {
        doctor: {
          especialidadId,
        },
        receta: {
          is: {
            medicamentos: {
              some: {
                medicamentoId,
              },
            },
          },
        },
      },
      include: {
        paciente: true,
        doctor: {
          include: {
            especialidad: true,
          },
        },
        receta: {
          include: {
            medicamentos: {
              include: {
                medicamento: true,
              },
            },
          },
        },
      },
    });
  }

  // Req 6: Actualización masiva del estado de citas en un día
  async actualizarEstadoMasivo(fecha: string, nuevoEstado: string) {
    const fechaDate = new Date(fecha);
    const fechaSiguiente = new Date(fechaDate);
    fechaSiguiente.setDate(fechaSiguiente.getDate() + 1);

    return this.prisma.cita.updateMany({
      where: {
        fecha: {
          gte: fechaDate,
          lt: fechaSiguiente,
        },
      },
      data: {
        estado: nuevoEstado,
      },
    });
  }

  update(id: number, updateCitaDto: UpdateCitaDto) {
    return this.prisma.cita.update({
      where: { id },
      data: updateCitaDto,
      include: {
        paciente: true,
        doctor: {
          include: {
            especialidad: true,
          },
        },
        receta: {
          include: {
            medicamentos: {
              include: {
                medicamento: true,
              },
            },
          },
        },
      },
    });
  }

  remove(id: number) {
    return this.prisma.cita.delete({
      where: { id },
    });
  }
}
