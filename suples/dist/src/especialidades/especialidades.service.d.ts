import { PrismaService } from '../prisma/prisma.service';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';
import { Prisma } from '@prisma/client';
export declare class EspecialidadesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createEspecialidadDto: CreateEspecialidadDto): Promise<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    findAll(): Prisma.PrismaPromise<({
        doctores: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        }[];
    } & {
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    })[]>;
    findOne(id: number): Prisma.Prisma__EspecialidadClient<({
        doctores: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        }[];
    } & {
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    update(id: number, updateEspecialidadDto: UpdateEspecialidadDto): Prisma.Prisma__EspecialidadClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__EspecialidadClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
