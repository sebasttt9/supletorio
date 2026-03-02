"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecetasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let RecetasService = class RecetasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createRecetaDto) {
        try {
            return await this.prisma.receta.create({
                data: createRecetaDto,
                include: {
                    cita: true,
                    medicamentos: {
                        include: {
                            medicamento: true,
                        },
                    },
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const targetField = error.meta?.target;
                    throw new common_1.BadRequestException(`El registro de receta con este ${targetField?.[0] || 'campo'} ya existe`);
                }
            }
            throw error;
        }
    }
    findAll() {
        return this.prisma.receta.findMany({
            include: {
                cita: true,
                medicamentos: {
                    include: {
                        medicamento: true,
                    },
                },
            },
        });
    }
    findOne(id) {
        return this.prisma.receta.findUnique({
            where: { id },
            include: {
                cita: true,
                medicamentos: {
                    include: {
                        medicamento: true,
                    },
                },
            },
        });
    }
    update(id, updateRecetaDto) {
        return this.prisma.receta.update({
            where: { id },
            data: updateRecetaDto,
        });
    }
    remove(id) {
        return this.prisma.receta.delete({
            where: { id },
        });
    }
};
exports.RecetasService = RecetasService;
exports.RecetasService = RecetasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RecetasService);
//# sourceMappingURL=recetas.service.js.map