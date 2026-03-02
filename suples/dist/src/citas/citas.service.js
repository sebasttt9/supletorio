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
exports.CitasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let CitasService = class CitasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createCitaDto) {
        const paciente = await this.prisma.paciente.findUnique({
            where: { id: createCitaDto.pacienteId },
        });
        if (!paciente) {
            throw new common_1.NotFoundException(`El paciente con ID ${createCitaDto.pacienteId} no existe`);
        }
        const doctor = await this.prisma.doctor.findUnique({
            where: { id: createCitaDto.doctorId },
        });
        if (!doctor) {
            throw new common_1.NotFoundException(`El doctor con ID ${createCitaDto.doctorId} no existe`);
        }
        const data = {
            ...createCitaDto,
            fecha: typeof createCitaDto.fecha === 'string'
                ? new Date(createCitaDto.fecha)
                : createCitaDto.fecha,
        };
        try {
            return await this.prisma.cita.create({
                data,
                include: {
                    paciente: true,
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
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new common_1.BadRequestException('Ya existe una cita para este paciente en la misma fecha y hora');
                }
            }
            throw error;
        }
    }
    findAll() {
        return this.prisma.cita.findMany({
            include: {
                paciente: true,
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
        });
    }
    findOne(id) {
        return this.prisma.cita.findUnique({
            where: { id },
            include: {
                paciente: true,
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
        });
    }
    async historialPaciente(pacienteId) {
        return this.prisma.cita.findMany({
            where: { pacienteId },
            include: {
                paciente: true,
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
            orderBy: { fecha: 'desc' },
        });
    }
    async citasEspecialidadConMedicamento(especialidadId, medicamentoId) {
        return this.prisma.cita.findMany({
            where: {
                doctor: {
                    especialidadId,
                },
                receta: {
                    is: {
                        medicamentos: {
                            some: {
                                medicamentoId,
                            },
                        },
                    },
                },
            },
            include: {
                paciente: true,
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
        });
    }
    async actualizarEstadoMasivo(fecha, nuevoEstado) {
        const fechaDate = new Date(fecha);
        const fechaSiguiente = new Date(fechaDate);
        fechaSiguiente.setDate(fechaSiguiente.getDate() + 1);
        return this.prisma.cita.updateMany({
            where: {
                fecha: {
                    gte: fechaDate,
                    lt: fechaSiguiente,
                },
            },
            data: {
                estado: nuevoEstado,
            },
        });
    }
    update(id, updateCitaDto) {
        return this.prisma.cita.update({
            where: { id },
            data: updateCitaDto,
            include: {
                paciente: true,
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
        });
    }
    remove(id) {
        return this.prisma.cita.delete({
            where: { id },
        });
    }
};
exports.CitasService = CitasService;
exports.CitasService = CitasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CitasService);
//# sourceMappingURL=citas.service.js.map