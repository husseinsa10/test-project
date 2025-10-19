import { Order } from '../../orders/entities/order.entity';
export declare class Item {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    orders: Order[];
}
