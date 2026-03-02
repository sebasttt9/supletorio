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
exports.DoctoresService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let DoctoresService = class DoctoresService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDoctorDto) {
        const especialidad = await this.prisma.especialidad.findUnique({
            where: { id: createDoctorDto.especialidadId },
        });
        if (!especialidad) {
            throw new common_1.NotFoundException(`La especialidad con ID ${createDoctorDto.especialidadId} no existe`);
        }
        try {
            return await this.prisma.doctor.create({
                data: createDoctorDto,
                include: {
                    especialidad: true,
                    citas: true,
                    usuario: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    const targetField = error.meta?.target;
                    throw new common_1.BadRequestException(`Ya existe un doctor con este ${targetField?.[0] || 'campo'}: ${createDoctorDto[targetField?.[0]] || 'valor'}`);
                }
            }
            throw error;
        }
    }
    findAll() {
        return this.prisma.doctor.findMany({
            include: {
                especialidad: true,
                citas: true,
                usuario: true,
            },
        });
    }
    findOne(id) {
        return this.prisma.doctor.findUnique({
            where: { id },
            include: {
                especialidad: true,
                citas: true,
                usuario: true,
            },
        });
    }
    async doctoresPorPacientes(minPacientes = 1, fechaInicio, fechaFin) {
        const citasWhere = fechaInicio && fechaFin
            ? {
                fecha: {
                    gte: new Date(fechaInicio),
                    lte: new Date(fechaFin),
                },
                estado: 'completada',
            }
            : {
                estado: 'completada',
            };
        const doctores = await this.prisma.doctor.findMany({
            include: {
                especialidad: true,
                citas: {
                    where: citasWhere,
                },
            },
        });
        return doctores
            .map((doctor) => {
            const pacientesUnicos = new Set(doctor.citas.map((cita) => cita.pacienteId));
            return {
                ...doctor,
                totalPacientesUnicos: pacientesUnicos.size,
                totalCitas: doctor.citas.length,
            };
        })
            .filter((doctor) => doctor.totalPacientesUnicos > minPacientes);
    }
    async doctoresSinMedicamentos() {
        const hace30Dias = new Date();
        hace30Dias.setDate(hace30Dias.getDate() - 30);
        const doctoresConMedicamentos = await this.prisma.cita.findMany({
            where: {
                fecha: {
                    gte: hace30Dias,
                },
                receta: {
                    is: {
                        medicamentos: {
                            some: {},
                        },
                    },
                },
            },
            select: {
                doctorId: true,
            },
            distinct: ['doctorId'],
        });
        const doctorIdsConMedicamentos = doctoresConMedicamentos.map((c) => c.doctorId);
        return this.prisma.doctor.findMany({
            where: {
                id: {
                    notIn: doctorIdsConMedicamentos,
                },
            },
            include: {
                especialidad: true,
                citas: {
                    where: {
                        fecha: {
                            gte: hace30Dias,
                        },
                    },
                },
            },
        });
    }
    async promedioMedicamentosPorCita() {
        const doctores = await this.prisma.doctor.findMany({
            include: {
                citas: {
                    include: {
                        receta: {
                            include: {
                                medicamentos: true,
                            },
                        },
                    },
                },
                especialidad: true,
            },
        });
        return doctores.map((doctor) => {
            const totalMedicamentos = doctor.citas.reduce((acc, cita) => {
                if (cita.receta) {
                    return acc + cita.receta.medicamentos.length;
                }
                return acc;
            }, 0);
            const citasConReceta = doctor.citas.filter((c) => c.receta).length;
            return {
                ...doctor,
                totalMedicamentos,
                totalCitas: doctor.citas.length,
                citasConReceta,
                promedioMedicamentosPorCita: doctor.citas.length > 0 ? totalMedicamentos / doctor.citas.length : 0,
            };
        });
    }
    async citasPorEspecialidadYDoctor() {
        const doctores = await this.prisma.doctor.findMany({
            include: {
                especialidad: true,
                citas: true,
            },
        });
        const resultado = {};
        doctores.forEach((doctor) => {
            if (!resultado[doctor.especialidad.nombre]) {
                resultado[doctor.especialidad.nombre] = {
                    especialidad: doctor.especialidad.nombre,
                    totalCitas: 0,
                    doctores: [],
                };
            }
            const doctorInfo = {
                doctorId: doctor.id,
                nombre: `${doctor.nombre} ${doctor.apellido}`,
                citasTotales: doctor.citas.length,
            };
            resultado[doctor.especialidad.nombre].doctores.push(doctorInfo);
            resultado[doctor.especialidad.nombre].totalCitas += doctor.citas.length;
        });
        return Object.values(resultado);
    }
    update(id, updateDoctorDto) {
        return this.prisma.doctor.update({
            where: { id },
            data: updateDoctorDto,
            include: {
                especialidad: true,
                citas: true,
                usuario: true,
            },
        });
    }
    remove(id) {
        return this.prisma.doctor.delete({
            where: { id },
        });
    }
};
exports.DoctoresService = DoctoresService;
exports.DoctoresService = DoctoresService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DoctoresService);
//# sourceMappingURL=doctores.service.js.map