import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class MedicamentosService {
  constructor(private prisma: PrismaService) {}

  async create(createMedicamentoDto: CreateMedicamentoDto) {
    try {
      return await this.prisma.medicamento.create({
        data: createMedicamentoDto,
        include: {
          recetas: {
            include: {
              receta: true,
            },
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `Ya existe un medicamento con este ${targetField?.[0] || 'campo'}: ${createMedicamentoDto[targetField?.[0]] || 'valor'}`,
          );
        }
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.medicamento.findMany({
      include: {
        recetas: {
          include: {
            receta: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.medicamento.findUnique({
      where: { id },
      include: {
        recetas: {
          include: {
            receta: true,
          },
        },
      },
    });
  }

  // Req 4: Reporte de medicamentos más recetados en el último mes
  async medicamentosMasRecetados() {
    const hace30Dias = new Date();
    hace30Dias.setDate(hace30Dias.getDate() - 30);

    const medicamentosRecetados = await this.prisma.recetaMedicamento.findMany({
      where: {
        receta: {
          fecha: {
            gte: hace30Dias,
          },
        },
      },
      include: {
        medicamento: true,
      },
    });

    // Agrupar y contar
    const contador: Record<string, { medicamentoId: number; nombre: string; descripcion: string | null; presentacion: string | null; totalRecetas: number }> = {};
    medicamentosRecetados.forEach((rm) => {
      if (!contador[rm.medicamento.nombre]) {
        contador[rm.medicamento.nombre] = {
          medicamentoId: rm.medicamento.id,
          nombre: rm.medicamento.nombre,
          descripcion: rm.medicamento.descripcion,
          presentacion: rm.medicamento.presentacion,
          totalRecetas: 0,
        };
      }
      contador[rm.medicamento.nombre].totalRecetas++;
    });

    // Convertir a array y ordenar por frecuencia
    return Object.values(contador)
      .sort((a, b) => b.totalRecetas - a.totalRecetas);
  }

  update(id: number, updateMedicamentoDto: UpdateMedicamentoDto) {
    return this.prisma.medicamento.update({
      where: { id },
      data: updateMedicamentoDto,
    });
  }

  remove(id: number) {
    return this.prisma.medicamento.delete({
      where: { id },
    });
  }
}
