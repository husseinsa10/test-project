import { Order } from 'src/modules/orders/entities/order.entity';
import { User } from 'src/modules/users/entities/user.entity';
export declare class Payment {
    id: string;
    paymentId: string;
    amount: number;
    status: string;
    orderId: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    order: Order;
    user: User;
}
