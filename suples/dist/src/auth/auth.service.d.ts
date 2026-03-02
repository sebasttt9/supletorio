import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service';
export declare class AuthService {
    private readonly usuariosService;
    private readonly jwtService;
    constructor(usuariosService: UsuariosService, jwtService: JwtService);
    validateUser(username: string, password: string): Promise<{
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
        createdAt: Date;
        updatedAt: Date;
        id: number;
        email: string;
        doctorId: number | null;
        username: string;
        rol: string;
    }>;
    login(username: string, password: string): Promise<{
        access_token: string;
        user: {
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
            createdAt: Date;
            updatedAt: Date;
            id: number;
            email: string;
            doctorId: number | null;
            username: string;
            rol: string;
        };
    }>;
}
