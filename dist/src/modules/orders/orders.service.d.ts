import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ItemsService } from '../items/items.service';
export declare class OrdersService {
    private ordersRepository;
    private itemsService;
    constructor(ordersRepository: Repository<Order>, itemsService: ItemsService);
    create(createOrderDto: CreateOrderDto, userId: string): Promise<Order>;
    findAll(userId?: string): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order>;
    remove(id: string): Promise<void>;
}
