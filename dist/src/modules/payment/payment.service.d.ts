import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { PaymentService as CustomPaymentService } from 'custom-payment';
import { OrdersService } from '../orders/orders.service';
export declare class PaymentService {
    private paymentsRepository;
    private customPaymentService;
    private ordersService;
    constructor(paymentsRepository: Repository<Payment>, customPaymentService: CustomPaymentService, ordersService: OrdersService);
    create(createPaymentDto: any): Promise<any>;
    checkPaymentStatus(paymentId: string): Promise<any>;
}
