import { OrderStatus } from '../entities/order.entity';
export declare class CreateOrderDto {
    itemId: string;
    quantity: number;
    status?: OrderStatus;
}
