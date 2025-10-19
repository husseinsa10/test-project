import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeederService } from './seeder.service';
import { SeederController } from './seeder.controller';
import { User } from '../../modules/users/entities/user.entity';
import { Item } from '../../modules/items/entities/item.entity';
import { Order } from '../../modules/orders/entities/order.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Item, Order])],
  controllers: [SeederController],
  providers: [SeederService],
  exports: [SeederService],
})
export class SeederModule {}
