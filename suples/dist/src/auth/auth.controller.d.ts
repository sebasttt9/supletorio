import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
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
