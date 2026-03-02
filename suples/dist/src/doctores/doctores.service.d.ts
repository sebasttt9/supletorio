import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { Prisma } from '@prisma/client';
export declare class DoctoresService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createDoctorDto: CreateDoctorDto): Promise<{
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        usuario: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            email: string;
            doctorId: number | null;
            username: string;
            password: string;
            rol: string;
        } | null;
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
        email: string;
        especialidadId: number;
    }>;
    findAll(): Prisma.PrismaPromise<({
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        usuario: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            email: string;
            doctorId: number | null;
            username: string;
            password: string;
            rol: string;
        } | null;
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
        email: string;
        especialidadId: number;
    })[]>;
    findOne(id: number): Prisma.Prisma__DoctorClient<({
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        usuario: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            email: string;
            doctorId: number | null;
            username: string;
            password: string;
            rol: string;
        } | null;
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
        email: string;
        especialidadId: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    doctoresPorPacientes(minPacientes?: number, fechaInicio?: string, fechaFin?: string): Promise<{
        totalPacientesUnicos: number;
        totalCitas: number;
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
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
        email: string;
        especialidadId: number;
    }[]>;
    doctoresSinMedicamentos(): Promise<({
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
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
        email: string;
        especialidadId: number;
    })[]>;
    promedioMedicamentosPorCita(): Promise<{
        totalMedicamentos: number;
        totalCitas: number;
        citasConReceta: number;
        promedioMedicamentosPorCita: number;
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        citas: ({
            receta: ({
                medicamentos: {
                    createdAt: Date;
                    updatedAt: Date;
                    id: number;
                    recetaId: number;
                    medicamentoId: number;
                    dosis: string;
                    frecuencia: string;
                    duracion: string;
                }[];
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
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string;
        especialidadId: number;
    }[]>;
    citasPorEspecialidadYDoctor(): Promise<unknown[]>;
    update(id: number, updateDoctorDto: UpdateDoctorDto): Prisma.Prisma__DoctorClient<{
        especialidad: {
            nombre: string;
            descripcion: string | null;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
        usuario: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            email: string;
            doctorId: number | null;
            username: string;
            password: string;
            rol: string;
        } | null;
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
        email: string;
        especialidadId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__DoctorClient<{
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string;
        especialidadId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
