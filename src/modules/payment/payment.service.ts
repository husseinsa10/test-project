import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { PaymentService as CustomPaymentService } from 'custom-payment';
import { OrdersService } from '../orders/orders.service';
@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
    private customPaymentService: CustomPaymentService,
    private ordersService: OrdersService,
  ) {}

  async create(createPaymentDto: any): Promise<any> {
    const { orderId } = createPaymentDto;
    const order = await this.ordersService.findOne(orderId);
    const payment = await this.customPaymentService.processPayment({
      amount: order.totalPrice,
      currency: 'usd',
      description: 'Payment for order',
      email: order.user.email,
      orderId: order.id,
      successUrl:
        'http://localhost:3000/payment/success?session_id={CHECKOUT_SESSION_ID}',
      cancelUrl: 'http://localhost:3000/payment/cancel',
    });

    await this.paymentsRepository.save({
      amount: +order.totalPrice,
      status: 'pending',
      orderId: order.id,
      userId: order.user.id,
      paymentId: payment.transactionId,
    });

    return payment;
  }

  async checkPaymentStatus(paymentId: string): Promise<any> {
    const payment = await this.paymentsRepository.findOne({
      where: { id: paymentId },
      relations: ['order', 'user'],
    });
    if (!payment) {
      throw new NotFoundException(`Payment with ID ${paymentId} not found`);
    }
    const checkStatus = await this.customPaymentService.getStatus(
      payment.paymentId,
    );
    payment.status = checkStatus.status;
    await this.paymentsRepository.save(payment);
    return payment;
  }
}
