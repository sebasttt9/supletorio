import { RecetasService } from './recetas.service';
import { CreateRecetaDto } from './dto/create-receta.dto';
import { UpdateRecetaDto } from './dto/update-receta.dto';
export declare class RecetasController {
    private readonly recetasService;
    constructor(recetasService: RecetasService);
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
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__RecetaClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateRecetaDto: UpdateRecetaDto): import(".prisma/client").Prisma.Prisma__RecetaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__RecetaClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        fecha: Date;
        observaciones: string | null;
        citaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
