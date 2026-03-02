import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Prisma } from '@prisma/client';
export declare class UsuariosService {
    private prisma;
    constructor(prisma: PrismaService);
    private sanitizeUser;
    create(createUsuarioDto: CreateUsuarioDto): Promise<Omit<{
        doctor: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        } | null;
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, "password">>;
    findAll(): Promise<Omit<{
        doctor: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        } | null;
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, "password">[]>;
    findOne(id: number): Promise<Omit<{
        doctor: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        } | null;
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, "password"> | null>;
    findByUsername(username: string): Prisma.Prisma__UsuarioClient<({
        doctor: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string;
            especialidadId: number;
        } | null;
    } & {
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Omit<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, "password">>;
    remove(id: number): Prisma.Prisma__UsuarioClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
