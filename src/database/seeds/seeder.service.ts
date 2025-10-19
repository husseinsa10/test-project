import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';
import { Item } from '../../modules/items/entities/item.entity';
import { Order } from '../../modules/orders/entities/order.entity';
import { userSeeds, hashUserPasswords } from './user.seed';
import { itemSeeds } from './item.seed';
import { orderSeeds } from './order.seed';

@Injectable()
export class SeederService {
  private readonly logger = new Logger(SeederService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Item)
    private itemRepository: Repository<Item>,
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async seed(): Promise<void> {
    this.logger.log('Starting database seeding...');

    try {
      // Clear existing data
      await this.clearDatabase();

      // Seed users
      await this.seedUsers();

      // Seed items
      await this.seedItems();

      // Seed orders
      await this.seedOrders();

      this.logger.log('Database seeding completed successfully!');
    } catch (error) {
      this.logger.error('Error during database seeding:', error);
      throw error;
    }
  }

  private async clearDatabase(): Promise<void> {
    this.logger.log('Clearing existing data...');

    // Use query builder to delete all records, respecting foreign key constraints
    await this.orderRepository.createQueryBuilder().delete().execute();

    await this.itemRepository.createQueryBuilder().delete().execute();

    await this.userRepository.createQueryBuilder().delete().execute();

    this.logger.log('Database cleared successfully');
  }

  private async seedUsers(): Promise<void> {
    this.logger.log('Seeding users...');

    const hashedUsers = await hashUserPasswords(userSeeds);
    const users = this.userRepository.create(hashedUsers);
    await this.userRepository.save(users);

    this.logger.log(`${users.length} users seeded successfully`);
  }

  private async seedItems(): Promise<void> {
    this.logger.log('Seeding items...');

    const items = this.itemRepository.create(itemSeeds);
    await this.itemRepository.save(items);

    this.logger.log(`${items.length} items seeded successfully`);
  }

  private async seedOrders(): Promise<void> {
    this.logger.log('Seeding orders...');

    // Get seeded users and items
    const users = await this.userRepository.find();
    const items = await this.itemRepository.find();

    if (users.length === 0 || items.length === 0) {
      this.logger.warn('Cannot seed orders: no users or items found');
      return;
    }

    // Create orders with random user and item assignments
    const orders = orderSeeds.map((orderSeed, index) => {
      const user = users[index % users.length];
      const item = items[index % items.length];

      return this.orderRepository.create({
        ...orderSeed,
        userId: user.id,
        itemId: item.id,
      });
    });

    await this.orderRepository.save(orders);

    this.logger.log(`${orders.length} orders seeded successfully`);
  }

  async clearAll(): Promise<void> {
    this.logger.log('Clearing all data...');
    await this.clearDatabase();
    this.logger.log('All data cleared successfully');
  }
}
