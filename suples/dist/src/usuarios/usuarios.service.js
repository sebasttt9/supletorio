"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
let UsuariosService = class UsuariosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    sanitizeUser(user) {
        const { password: _password, ...safeUser } = user;
        return safeUser;
    }
    async create(createUsuarioDto) {
        try {
            const hashedPassword = await bcrypt.hash(createUsuarioDto.password, 10);
            const created = await this.prisma.usuario.create({
                data: {
                    ...createUsuarioDto,
                    password: hashedPassword,
                },
                include: {
                    doctor: true,
                },
            });
            return this.sanitizeUser(created);
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const targetField = error.meta?.target;
                    throw new common_1.BadRequestException(`Ya existe un usuario con este ${targetField?.[0] || 'campo'}: ${createUsuarioDto[targetField?.[0]] || 'valor'}`);
                }
            }
            throw error;
        }
    }
    async findAll() {
        const users = await this.prisma.usuario.findMany({
            include: {
                doctor: true,
            },
        });
        return users.map((user) => this.sanitizeUser(user));
    }
    async findOne(id) {
        const user = await this.prisma.usuario.findUnique({
            where: { id },
            include: {
                doctor: true,
            },
        });
        return user ? this.sanitizeUser(user) : null;
    }
    findByUsername(username) {
        return this.prisma.usuario.findUnique({
            where: { username },
            include: {
                doctor: true,
            },
        });
    }
    async update(id, updateUsuarioDto) {
        const data = { ...updateUsuarioDto };
        if (updateUsuarioDto.password) {
            data.password = await bcrypt.hash(updateUsuarioDto.password, 10);
        }
        const updated = await this.prisma.usuario.update({
            where: { id },
            data,
        });
        return this.sanitizeUser(updated);
    }
    remove(id) {
        return this.prisma.usuario.delete({
            where: { id },
        });
    }
};
exports.UsuariosService = UsuariosService;
exports.UsuariosService = UsuariosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsuariosService);
//# sourceMappingURL=usuarios.service.js.map