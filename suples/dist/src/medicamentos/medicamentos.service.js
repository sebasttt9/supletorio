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
exports.MedicamentosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let MedicamentosService = class MedicamentosService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createMedicamentoDto) {
        try {
            return await this.prisma.medicamento.create({
                data: createMedicamentoDto,
                include: {
                    recetas: {
                        include: {
                            receta: true,
                        },
                    },
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const targetField = error.meta?.target;
                    throw new common_1.BadRequestException(`Ya existe un medicamento con este ${targetField?.[0] || 'campo'}: ${createMedicamentoDto[targetField?.[0]] || 'valor'}`);
                }
            }
            throw error;
        }
    }
    findAll() {
        return this.prisma.medicamento.findMany({
            include: {
                recetas: {
                    include: {
                        receta: true,
                    },
                },
            },
        });
    }
    findOne(id) {
        return this.prisma.medicamento.findUnique({
            where: { id },
            include: {
                recetas: {
                    include: {
                        receta: true,
                    },
                },
            },
        });
    }
    async medicamentosMasRecetados() {
        const hace30Dias = new Date();
        hace30Dias.setDate(hace30Dias.getDate() - 30);
        const medicamentosRecetados = await this.prisma.recetaMedicamento.findMany({
            where: {
                receta: {
                    fecha: {
                        gte: hace30Dias,
                    },
                },
            },
            include: {
                medicamento: true,
            },
        });
        const contador = {};
        medicamentosRecetados.forEach((rm) => {
            if (!contador[rm.medicamento.nombre]) {
                contador[rm.medicamento.nombre] = {
                    medicamentoId: rm.medicamento.id,
                    nombre: rm.medicamento.nombre,
                    descripcion: rm.medicamento.descripcion,
                    presentacion: rm.medicamento.presentacion,
                    totalRecetas: 0,
                };
            }
            contador[rm.medicamento.nombre].totalRecetas++;
        });
        return Object.values(contador)
            .sort((a, b) => b.totalRecetas - a.totalRecetas);
    }
    update(id, updateMedicamentoDto) {
        return this.prisma.medicamento.update({
            where: { id },
            data: updateMedicamentoDto,
        });
    }
    remove(id) {
        return this.prisma.medicamento.delete({
            where: { id },
        });
    }
};
exports.MedicamentosService = MedicamentosService;
exports.MedicamentosService = MedicamentosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MedicamentosService);
//# sourceMappingURL=medicamentos.service.js.map