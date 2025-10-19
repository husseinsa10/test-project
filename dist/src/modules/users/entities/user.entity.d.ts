import { Order } from '../../orders/entities/order.entity';
import { Payment } from 'src/modules/payment/entities/payment.entity';
export declare class User {
    id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    orders: Order[];
    transactions: Payment[];
}
