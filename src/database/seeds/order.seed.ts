import { Order, OrderStatus } from '../../modules/orders/entities/order.entity';

export const orderSeeds: Partial<Order>[] = [
  {
    quantity: 1,
    totalPrice: 1299.99,
    status: OrderStatus.DELIVERED,
  },
  {
    quantity: 2,
    totalPrice: 59.98,
    status: OrderStatus.SHIPPED,
  },
  {
    quantity: 1,
    totalPrice: 149.99,
    status: OrderStatus.CONFIRMED,
  },
  {
    quantity: 1,
    totalPrice: 399.99,
    status: OrderStatus.PENDING,
  },
  {
    quantity: 3,
    totalPrice: 239.97,
    status: OrderStatus.DELIVERED,
  },
  {
    quantity: 1,
    totalPrice: 199.99,
    status: OrderStatus.CANCELLED,
  },
  {
    quantity: 2,
    totalPrice: 99.98,
    status: OrderStatus.SHIPPED,
  },
  {
    quantity: 1,
    totalPrice: 199.99,
    status: OrderStatus.DELIVERED,
  },
  {
    quantity: 1,
    totalPrice: 39.99,
    status: OrderStatus.CONFIRMED,
  },
  {
    quantity: 1,
    totalPrice: 59.99,
    status: OrderStatus.PENDING,
  },
];
