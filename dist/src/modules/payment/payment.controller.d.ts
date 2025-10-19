import { PaymentService } from './payment.service';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    create(createPaymentDto: any): Promise<any>;
    checkPaymentStatus(id: string): Promise<any>;
}
