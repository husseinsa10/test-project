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
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./entities/payment.entity");
const custom_payment_1 = require("custom-payment");
const orders_service_1 = require("../orders/orders.service");
let PaymentService = class PaymentService {
    paymentsRepository;
    customPaymentService;
    ordersService;
    constructor(paymentsRepository, customPaymentService, ordersService) {
        this.paymentsRepository = paymentsRepository;
        this.customPaymentService = customPaymentService;
        this.ordersService = ordersService;
    }
    async create(createPaymentDto) {
        const { orderId } = createPaymentDto;
        const order = await this.ordersService.findOne(orderId);
        const payment = await this.customPaymentService.processPayment({
            amount: order.totalPrice,
            currency: 'usd',
            description: 'Payment for order',
            email: order.user.email,
            orderId: order.id,
            successUrl: 'http://localhost:3000/payment/success?session_id={CHECKOUT_SESSION_ID}',
            cancelUrl: 'http://localhost:3000/payment/cancel',
        });
        await this.paymentsRepository.save({
            amount: +order.totalPrice,
            status: 'pending',
            orderId: order.id,
            userId: order.user.id,
            paymentId: payment.transactionId,
        });
        return payment;
    }
    async checkPaymentStatus(paymentId) {
        const payment = await this.paymentsRepository.findOne({
            where: { id: paymentId },
            relations: ['order', 'user'],
        });
        if (!payment) {
            throw new common_1.NotFoundException(`Payment with ID ${paymentId} not found`);
        }
        const checkStatus = await this.customPaymentService.getStatus(payment.paymentId);
        payment.status = checkStatus.status;
        await this.paymentsRepository.save(payment);
        return payment;
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        custom_payment_1.PaymentService,
        orders_service_1.OrdersService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map