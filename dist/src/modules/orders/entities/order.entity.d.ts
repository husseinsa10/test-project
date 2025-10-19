import { User } from '../../users/entities/user.entity';
import { Item } from '../../items/entities/item.entity';
import { Payment } from 'src/modules/payment/entities/payment.entity';
export declare enum OrderStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    SHIPPED = "shipped",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}
export declare class Order {
    id: string;
    userId: string;
    itemId: string;
    quantity: number;
    totalPrice: number;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
    user: User;
    item: Item;
    transactions: Payment[];
}
