import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class EspecialidadesService {
  constructor(private prisma: PrismaService) {}

  async create(createEspecialidadDto: CreateEspecialidadDto) {
    try {
      return await this.prisma.especialidad.create({
        data: createEspecialidadDto,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `Ya existe una especialidad con este ${targetField?.[0] || 'campo'}: ${createEspecialidadDto[targetField?.[0]] || 'valor'}`,
          );
        }
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.especialidad.findMany({
      include: {
        doctores: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.especialidad.findUnique({
      where: { id },
      include: {
        doctores: true,
      },
    });
  }

  update(id: number, updateEspecialidadDto: UpdateEspecialidadDto) {
    return this.prisma.especialidad.update({
      where: { id },
      data: updateEspecialidadDto,
    });
  }

  remove(id: number) {
    return this.prisma.especialidad.delete({
      where: { id },
    });
  }
}
