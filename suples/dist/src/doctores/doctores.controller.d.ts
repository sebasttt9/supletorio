import { DoctoresService } from './doctores.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
export declare class DoctoresController {
    private readonly doctoresService;
    constructor(doctoresService: DoctoresService);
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
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
    doctoresPorPacientes(minPacientes?: string, fechaInicio?: string, fechaFin?: string): Promise<{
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__DoctorClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateDoctorDto: UpdateDoctorDto): import(".prisma/client").Prisma.Prisma__DoctorClient<{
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
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__DoctorClient<{
        nombre: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        apellido: string;
        telefono: string | null;
        email: string;
        especialidadId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
