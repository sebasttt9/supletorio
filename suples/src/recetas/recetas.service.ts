import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecetaDto } from './dto/create-receta.dto';
import { UpdateRecetaDto } from './dto/update-receta.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class RecetasService {
  constructor(private prisma: PrismaService) {}

  async create(createRecetaDto: CreateRecetaDto) {
    try {
      return await this.prisma.receta.create({
        data: createRecetaDto,
        include: {
          cita: true,
          medicamentos: {
            include: {
              medicamento: true,
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `El registro de receta con este ${targetField?.[0] || 'campo'} ya existe`,
          );
        }
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.receta.findMany({
      include: {
        cita: true,
        medicamentos: {
          include: {
            medicamento: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.receta.findUnique({
      where: { id },
      include: {
        cita: true,
        medicamentos: {
          include: {
            medicamento: true,
          },
        },
      },
    });
  }

  update(id: number, updateRecetaDto: UpdateRecetaDto) {
    return this.prisma.receta.update({
      where: { id },
      data: updateRecetaDto,
    });
  }

  remove(id: number) {
    return this.prisma.receta.delete({
      where: { id },
    });
  }
}
