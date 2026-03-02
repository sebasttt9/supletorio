import { MedicamentosService } from './medicamentos.service';
import { CreateMedicamentoDto } from './dto/create-medicamento.dto';
import { UpdateMedicamentoDto } from './dto/update-medicamento.dto';
export declare class MedicamentosController {
    private readonly medicamentosService;
    constructor(medicamentosService: MedicamentosService);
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
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
    medicamentosMasRecetados(): Promise<{
        medicamentoId: number;
        nombre: string;
        descripcion: string | null;
        presentacion: string | null;
        totalRecetas: number;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__MedicamentoClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateMedicamentoDto: UpdateMedicamentoDto): import(".prisma/client").Prisma.Prisma__MedicamentoClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__MedicamentoClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        presentacion: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
