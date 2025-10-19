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
exports.SeederController = void 0;
const common_1 = require("@nestjs/common");
const seeder_service_1 = require("./seeder.service");
const jwt_auth_guard_1 = require("../../modules/auth/guards/jwt-auth.guard");
let SeederController = class SeederController {
    seederService;
    constructor(seederService) {
        this.seederService = seederService;
    }
    async seed() {
        await this.seederService.seed();
        return {
            message: 'Database seeded successfully',
            timestamp: new Date().toISOString(),
        };
    }
    async clear() {
        await this.seederService.clearAll();
        return {
            message: 'Database cleared successfully',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.SeederController = SeederController;
__decorate([
    (0, common_1.Post)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SeederController.prototype, "seed", null);
__decorate([
    (0, common_1.Delete)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SeederController.prototype, "clear", null);
exports.SeederController = SeederController = __decorate([
    (0, common_1.Controller)('seeder'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [seeder_service_1.SeederService])
], SeederController);
//# sourceMappingURL=seeder.controller.js.map