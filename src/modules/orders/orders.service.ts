import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ItemsService } from '../items/items.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private itemsService: ItemsService,
  ) {}

  async create(createOrderDto: CreateOrderDto, userId: string): Promise<Order> {
    const item = await this.itemsService.findOne(createOrderDto.itemId);

    if (item.stock < createOrderDto.quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    const totalPrice = item.price * createOrderDto.quantity;

    const order = this.ordersRepository.create({
      ...createOrderDto,
      userId,
      totalPrice,
    });

    // Update item stock
    await this.itemsService.updateStock(
      createOrderDto.itemId,
      createOrderDto.quantity,
    );

    return this.ordersRepository.save(order);
  }

  async findAll(userId?: string): Promise<Order[]> {
    const where = userId ? { userId } : {};
    return this.ordersRepository.find({
      where,
      relations: ['user', 'item'],
    });
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['user', 'item'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.findOne(id);
    Object.assign(order, updateOrderDto);
    return this.ordersRepository.save(order);
  }

  async remove(id: string): Promise<void> {
    const order = await this.findOne(id);
    await this.ordersRepository.remove(order);
  }
}
