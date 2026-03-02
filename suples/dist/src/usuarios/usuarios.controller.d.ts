import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
export declare class UsuariosController {
    private readonly usuariosService;
    constructor(usuariosService: UsuariosService);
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
    findOne(id: string): Promise<Omit<{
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
    update(id: string, updateUsuarioDto: UpdateUsuarioDto): Promise<Omit<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, "password">>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__UsuarioClient<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        password: string;
        rol: string;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
