import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto';
import { Prisma } from '@prisma/client';
export declare class MedicamentosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createMedicamentoDto: CreateMedicamentoDto): Promise<{
        recetas: ({
            receta: {
                createdAt: Date;
                updatedAt: Date;
                id: number;
                fecha: Date;
                observaciones: string | null;
                citaId: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            recetaId: number;
            medicamentoId: number;
            dosis: string;
            frecuencia: string;
            duracion: string;
        })[];
    } & {
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }>;
    findAll(): Prisma.PrismaPromise<({
        recetas: ({
            receta: {
                createdAt: Date;
                updatedAt: Date;
                id: number;
                fecha: Date;
                observaciones: string | null;
                citaId: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            recetaId: number;
            medicamentoId: number;
            dosis: string;
            frecuencia: string;
            duracion: string;
        })[];
    } & {
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    })[]>;
    findOne(id: number): Prisma.Prisma__MedicamentoClient<({
        recetas: ({
            receta: {
                createdAt: Date;
                updatedAt: Date;
                id: number;
                fecha: Date;
                observaciones: string | null;
                citaId: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            recetaId: number;
            medicamentoId: number;
            dosis: string;
            frecuencia: string;
            duracion: string;
        })[];
    } & {
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    medicamentosMasRecetados(): Promise<{
        medicamentoId: number;
        nombre: string;
        descripcion: string | null;
        presentacion: string | null;
        totalRecetas: number;
    }[]>;
    update(id: number, updateMedicamentoDto: UpdateMedicamentoDto): Prisma.Prisma__MedicamentoClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__MedicamentoClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
