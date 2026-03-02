import { EspecialidadesService } from './especialidades.service';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';
export declare class EspecialidadesController {
    private readonly especialidadesService;
    constructor(especialidadesService: EspecialidadesService);
    create(createEspecialidadDto: CreateEspecialidadDto): Promise<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<({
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
    findOne(id: string): import(".prisma/client").Prisma.Prisma__EspecialidadClient<({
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
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateEspecialidadDto: UpdateEspecialidadDto): import(".prisma/client").Prisma.Prisma__EspecialidadClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__EspecialidadClient<{
        nombre: string;
        descripcion: string | null;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
