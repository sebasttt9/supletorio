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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoctoresController = void 0;
const common_1 = require("@nestjs/common");
const doctores_service_1 = require("./doctores.service");
const create_doctor_dto_1 = require("./dto/create-doctor.dto");
const update_doctor_dto_1 = require("./dto/update-doctor.dto");
let DoctoresController = class DoctoresController {
    doctoresService;
    constructor(doctoresService) {
        this.doctoresService = doctoresService;
    }
    create(createDoctorDto) {
        return this.doctoresService.create(createDoctorDto);
    }
    findAll() {
        return this.doctoresService.findAll();
    }
    doctoresPorPacientes(minPacientes, fechaInicio, fechaFin) {
        return this.doctoresService.doctoresPorPacientes(minPacientes ? parseInt(minPacientes) : 1, fechaInicio, fechaFin);
    }
    doctoresSinMedicamentos() {
        return this.doctoresService.doctoresSinMedicamentos();
    }
    promedioMedicamentosPorCita() {
        return this.doctoresService.promedioMedicamentosPorCita();
    }
    citasPorEspecialidadYDoctor() {
        return this.doctoresService.citasPorEspecialidadYDoctor();
    }
    findOne(id) {
        return this.doctoresService.findOne(+id);
    }
    update(id, updateDoctorDto) {
        return this.doctoresService.update(+id, updateDoctorDto);
    }
    remove(id) {
        return this.doctoresService.remove(+id);
    }
};
exports.DoctoresController = DoctoresController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_doctor_dto_1.CreateDoctorDto]),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('reportes/por-pacientes'),
    __param(0, (0, common_1.Query)('minPacientes')),
    __param(1, (0, common_1.Query)('fechaInicio')),
    __param(2, (0, common_1.Query)('fechaFin')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "doctoresPorPacientes", null);
__decorate([
    (0, common_1.Get)('reportes/sin-medicamentos'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "doctoresSinMedicamentos", null);
__decorate([
    (0, common_1.Get)('reportes/promedio-medicamentos'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "promedioMedicamentosPorCita", null);
__decorate([
    (0, common_1.Get)('reportes/citas-por-especialidad'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "citasPorEspecialidadYDoctor", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_doctor_dto_1.UpdateDoctorDto]),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DoctoresController.prototype, "remove", null);
exports.DoctoresController = DoctoresController = __decorate([
    (0, common_1.Controller)('doctores'),
    __metadata("design:paramtypes", [doctores_service_1.DoctoresService])
], DoctoresController);
//# sourceMappingURL=doctores.controller.js.map