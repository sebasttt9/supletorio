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
exports.MedicamentosController = void 0;
const common_1 = require("@nestjs/common");
const medicamentos_service_1 = require("./medicamentos.service");
const create_medicamento_dto_1 = require("./dto/create-medicamento.dto");
const update_medicamento_dto_1 = require("./dto/update-medicamento.dto");
let MedicamentosController = class MedicamentosController {
    medicamentosService;
    constructor(medicamentosService) {
        this.medicamentosService = medicamentosService;
    }
    create(createMedicamentoDto) {
        return this.medicamentosService.create(createMedicamentoDto);
    }
    findAll() {
        return this.medicamentosService.findAll();
    }
    medicamentosMasRecetados() {
        return this.medicamentosService.medicamentosMasRecetados();
    }
    findOne(id) {
        return this.medicamentosService.findOne(+id);
    }
    update(id, updateMedicamentoDto) {
        return this.medicamentosService.update(+id, updateMedicamentoDto);
    }
    remove(id) {
        return this.medicamentosService.remove(+id);
    }
};
exports.MedicamentosController = MedicamentosController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_medicamento_dto_1.CreateMedicamentoDto]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('reportes/mas-recetados'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "medicamentosMasRecetados", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_medicamento_dto_1.UpdateMedicamentoDto]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MedicamentosController.prototype, "remove", null);
exports.MedicamentosController = MedicamentosController = __decorate([
    (0, common_1.Controller)('medicamentos'),
    __metadata("design:paramtypes", [medicamentos_service_1.MedicamentosService])
], MedicamentosController);
//# sourceMappingURL=medicamentos.controller.js.map