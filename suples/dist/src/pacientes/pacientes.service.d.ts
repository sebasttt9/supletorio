import { PrismaService } from '../prisma/prisma.service';
import { CreatePacienteDto } from './dto/create-paciente.dto';
import { UpdatePacienteDto } from './dto/update-paciente.dto';
import { Prisma } from '@prisma/client';
export declare class PacientesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createPacienteDto: CreatePacienteDto): Promise<{
        citas: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        }[];
    } & {
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    }>;
    findAll(): Prisma.PrismaPromise<({
        citas: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        }[];
    } & {
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    })[]>;
    findOne(id: number): Prisma.Prisma__PacienteClient<({
        citas: ({
            doctor: {
                especialidad: {
                    nombre: string;
                    descripcion: string | null;
                    createdAt: Date;
                    updatedAt: Date;
                    id: number;
                };
            } & {
                nombre: string;
                createdAt: Date;
                updatedAt: Date;
                id: number;
                apellido: string;
                telefono: string | null;
                email: string;
                especialidadId: number;
            };
            receta: ({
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
            }) | null;
        } & {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        })[];
    } & {
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    pacientesSinCitas(): Promise<({
        citas: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        }[];
    } & {
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    })[]>;
    buscarPorNombre(busqueda: string): Promise<{
        totalCitas: number;
        ultimaCita: Date | null;
        citas: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        }[];
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    }[]>;
    update(id: number, updatePacienteDto: UpdatePacienteDto): Prisma.Prisma__PacienteClient<{
        citas: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            fecha: Date;
            hora: string;
            motivo: string | null;
            estado: string;
            pacienteId: number;
            doctorId: number;
        }[];
    } & {
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__PacienteClient<{
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string | null;
        fechaNacimiento: Date | null;
        direccion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
