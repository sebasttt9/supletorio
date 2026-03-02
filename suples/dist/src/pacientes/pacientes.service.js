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
exports.PacientesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let PacientesService = class PacientesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPacienteDto) {
        try {
            const data = {
                ...createPacienteDto,
                ...(createPacienteDto.fechaNacimiento && {
                    fechaNacimiento: new Date(createPacienteDto.fechaNacimiento),
                }),
            };
            return await this.prisma.paciente.create({
                data,
                include: {
                    citas: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const targetField = error.meta?.target;
                    throw new common_1.BadRequestException(`Ya existe un paciente con este ${targetField?.[0] || 'campo'}: ${createPacienteDto[targetField?.[0]] || 'valor'}`);
                }
            }
            throw error;
        }
    }
    findAll() {
        return this.prisma.paciente.findMany({
            include: {
                citas: true,
            },
        });
    }
    findOne(id) {
        return this.prisma.paciente.findUnique({
            where: { id },
            include: {
                citas: {
                    include: {
                        doctor: {
                            include: {
                                especialidad: true,
                            },
                        },
                        receta: {
                            include: {
                                medicamentos: {
                                    include: {
                                        medicamento: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
    }
    async pacientesSinCitas() {
        const hace6Meses = new Date();
        hace6Meses.setMonth(hace6Meses.getMonth() - 6);
        const pacientesConCitas = await this.prisma.cita.findMany({
            where: {
                fecha: {
                    gte: hace6Meses,
                },
            },
            select: {
                pacienteId: true,
            },
            distinct: ['pacienteId'],
        });
        const pacienteIdsConCitas = pacientesConCitas.map((c) => c.pacienteId);
        return this.prisma.paciente.findMany({
            where: {
                id: {
                    notIn: pacienteIdsConCitas,
                },
            },
            include: {
                citas: true,
            },
        });
    }
    async buscarPorNombre(busqueda) {
        const pacientes = await this.prisma.paciente.findMany({
            where: {
                OR: [
                    {
                        nombre: {
                            contains: busqueda,
                            mode: 'insensitive',
                        },
                    },
                    {
                        apellido: {
                            contains: busqueda,
                            mode: 'insensitive',
                        },
                    },
                ],
            },
            include: {
                citas: {
                    orderBy: {
                        fecha: 'desc',
                    },
                },
            },
        });
        return pacientes.map((paciente) => {
            const ultimaCita = paciente.citas.length > 0 ? paciente.citas[0] : null;
            return {
                ...paciente,
                totalCitas: paciente.citas.length,
                ultimaCita: ultimaCita ? ultimaCita.fecha : null,
            };
        });
    }
    update(id, updatePacienteDto) {
        return this.prisma.paciente.update({
            where: { id },
            data: updatePacienteDto,
            include: {
                citas: true,
            },
        });
    }
    remove(id) {
        return this.prisma.paciente.delete({
            where: { id },
        });
    }
};
exports.PacientesService = PacientesService;
exports.PacientesService = PacientesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PacientesService);
//# sourceMappingURL=pacientes.service.js.map