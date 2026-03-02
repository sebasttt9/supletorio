import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class PacientesService {
  constructor(private prisma: PrismaService) {}

  async create(createPacienteDto: CreatePacienteDto) {
    try {
      // Convertir fechaNacimiento a Date si es string
      const data = {
        ...createPacienteDto,
        ...(createPacienteDto.fechaNacimiento && {
          fechaNacimiento: new Date(createPacienteDto.fechaNacimiento),
        }),
      };

      return await this.prisma.paciente.create({
        data,
        include: {
          citas: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `Ya existe un paciente con este ${targetField?.[0] || 'campo'}: ${createPacienteDto[targetField?.[0]] || 'valor'}`,
          );
        }
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.paciente.findMany({
      include: {
        citas: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.paciente.findUnique({
      where: { id },
      include: {
        citas: {
          include: {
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
        },
      },
    });
  }

  // Req 5: Obtener pacientes sin citas en los últimos 6 meses
  async pacientesSinCitas() {
    const hace6Meses = new Date();
    hace6Meses.setMonth(hace6Meses.getMonth() - 6);

    const pacientesConCitas = await this.prisma.cita.findMany({
      where: {
        fecha: {
          gte: hace6Meses,
        },
      },
      select: {
        pacienteId: true,
      },
      distinct: ['pacienteId'],
    });

    const pacienteIdsConCitas = pacientesConCitas.map((c) => c.pacienteId);

    return this.prisma.paciente.findMany({
      where: {
        id: {
          notIn: pacienteIdsConCitas,
        },
      },
      include: {
        citas: true,
      },
    });
  }

  // Req 10: Buscar pacientes por nombre o apellido con cantidad de citas y fecha última cita
  async buscarPorNombre(busqueda: string) {
    const pacientes = await this.prisma.paciente.findMany({
      where: {
        OR: [
          {
            nombre: {
              contains: busqueda,
              mode: 'insensitive',
            },
          },
          {
            apellido: {
              contains: busqueda,
              mode: 'insensitive',
            },
          },
        ],
      },
      include: {
        citas: {
          orderBy: {
            fecha: 'desc',
          },
        },
      },
    });

    return pacientes.map((paciente) => {
      const ultimaCita = paciente.citas.length > 0 ? paciente.citas[0] : null;
      return {
        ...paciente,
        totalCitas: paciente.citas.length,
        ultimaCita: ultimaCita ? ultimaCita.fecha : null,
      };
    });
  }

  update(id: number, updatePacienteDto: UpdatePacienteDto) {
    return this.prisma.paciente.update({
      where: { id },
      data: updatePacienteDto,
      include: {
        citas: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.paciente.delete({
      where: { id },
    });
  }
}