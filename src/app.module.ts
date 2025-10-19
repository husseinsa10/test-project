import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { getDatabaseConfig } from './config/database.config';
import { UsersModule } from './modules/users/users.module';
import { ItemsModule } from './modules/items/items.module';
import { OrdersModule } from './modules/orders/orders.module';
import { AuthModule } from './modules/auth/auth.module';
import { SeederModule } from './database/seeds/seeder.module';
import { PaymentModule } from './modules/payment/payment.module';

import {
  PaymentModule as CustomPaymentModule,
  PaymentProvider,
} from 'custom-payment';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getDatabaseConfig,
      inject: [ConfigService],
    }),
    CustomPaymentModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        provider: PaymentProvider.,
        key: configService.get('STRIPE_SECRET_KEY') || '',
      }),
      inject: [ConfigService],
    }),

    UsersModule,
    ItemsModule,
    OrdersModule,
    AuthModule,
    SeederModule,
    PaymentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
