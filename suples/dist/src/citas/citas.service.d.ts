import { PrismaService } from '../prisma/prisma.service';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Prisma } from '@prisma/client';
export declare class CitasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCitaDto: CreateCitaDto): Promise<{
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    }>;
    findAll(): Prisma.PrismaPromise<({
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    })[]>;
    findOne(id: number): Prisma.Prisma__CitaClient<({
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    historialPaciente(pacienteId: number): Promise<({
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    })[]>;
    citasEspecialidadConMedicamento(especialidadId: number, medicamentoId: number): Promise<({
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    })[]>;
    actualizarEstadoMasivo(fecha: string, nuevoEstado: string): Promise<Prisma.BatchPayload>;
    update(id: number, updateCitaDto: UpdateCitaDto): Prisma.Prisma__CitaClient<{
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
        paciente: {
            nombre: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            apellido: string;
            telefono: string | null;
            email: string | null;
            fechaNacimiento: Date | null;
            direccion: string | null;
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
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
    remove(id: number): Prisma.Prisma__CitaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        hora: string;
        motivo: string | null;
        estado: string;
        pacienteId: number;
        doctorId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, Prisma.PrismaClientOptions>;
}
