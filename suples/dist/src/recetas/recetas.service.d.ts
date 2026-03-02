import { PrismaService } from '../prisma/prisma.service';
import { CreateRecetaDto } from './dto/create-receta.dto';
import { UpdateRecetaDto } from './dto/update-receta.dto';
import { Prisma } from '@prisma/client';
export declare class RecetasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createRecetaDto: CreateRecetaDto): Promise<{
        cita: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        };
        medicamentos: ({
            medicamento: {
                nombre: string;
                descripcion: string | null;
                createdAt: Date;
                updatedAt: Date;
                id: number;
                presentacion: string | null;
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
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }>;
    findAll(): Prisma.PrismaPromise<({
        cita: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        };
        medicamentos: ({
            medicamento: {
                nombre: string;
                descripcion: string | null;
                createdAt: Date;
                updatedAt: Date;
                id: number;
                presentacion: string | null;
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
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    })[]>;
    findOne(id: number): Prisma.Prisma__RecetaClient<({
        cita: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        };
        medicamentos: ({
            medicamento: {
                nombre: string;
                descripcion: string | null;
                createdAt: Date;
                updatedAt: Date;
                id: number;
                presentacion: string | null;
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
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    update(id: number, updateRecetaDto: UpdateRecetaDto): Prisma.Prisma__RecetaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__RecetaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
