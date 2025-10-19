"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderSeeds = void 0;
const order_entity_1 = require("../../modules/orders/entities/order.entity");
exports.orderSeeds = [
    {
        quantity: 1,
        totalPrice: 1299.99,
        status: order_entity_1.OrderStatus.DELIVERED,
    },
    {
        quantity: 2,
        totalPrice: 59.98,
        status: order_entity_1.OrderStatus.SHIPPED,
    },
    {
        quantity: 1,
        totalPrice: 149.99,
        status: order_entity_1.OrderStatus.CONFIRMED,
    },
    {
        quantity: 1,
        totalPrice: 399.99,
        status: order_entity_1.OrderStatus.PENDING,
    },
    {
        quantity: 3,
        totalPrice: 239.97,
        status: order_entity_1.OrderStatus.DELIVERED,
    },
    {
        quantity: 1,
        totalPrice: 199.99,
        status: order_entity_1.OrderStatus.CANCELLED,
    },
    {
        quantity: 2,
        totalPrice: 99.98,
        status: order_entity_1.OrderStatus.SHIPPED,
    },
    {
        quantity: 1,
        totalPrice: 199.99,
        status: order_entity_1.OrderStatus.DELIVERED,
    },
    {
        quantity: 1,
        totalPrice: 39.99,
        status: order_entity_1.OrderStatus.CONFIRMED,
    },
    {
        quantity: 1,
        totalPrice: 59.99,
        status: order_entity_1.OrderStatus.PENDING,
    },
];
//# sourceMappingURL=order.seed.js.map