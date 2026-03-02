import { CitasService } from './citas.service';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
export declare class CitasController {
    private readonly citasService;
    constructor(citasService: CitasService);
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
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__CitaClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    historialPaciente(pacienteId: string): Promise<({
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
    citasEspecialidadConMedicamento(especialidadId: string, medicamentoId: string): Promise<({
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
    actualizarEstadoMasivo(fecha: string, estado: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    update(id: string, updateCitaDto: UpdateCitaDto): import(".prisma/client").Prisma.Prisma__CitaClient<{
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
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__CitaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        hora: string;
        motivo: string | null;
        estado: string;
        pacienteId: number;
        doctorId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
