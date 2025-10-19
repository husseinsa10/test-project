import { Repository } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';
import { Item } from '../../modules/items/entities/item.entity';
import { Order } from '../../modules/orders/entities/order.entity';
export declare class SeederService {
    private userRepository;
    private itemRepository;
    private orderRepository;
    private readonly logger;
    constructor(userRepository: Repository<User>, itemRepository: Repository<Item>, orderRepository: Repository<Order>);
    seed(): Promise<void>;
    private clearDatabase;
    private seedUsers;
    private seedItems;
    private seedOrders;
    clearAll(): Promise<void>;
}
