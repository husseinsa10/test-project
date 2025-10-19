import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post()
  create(@Body() createPaymentDto: any) {
    return this.paymentService.create(createPaymentDto);
  }

  @Get(':id')
  checkPaymentStatus(@Param('id') id: string) {
    return this.paymentService.checkPaymentStatus(id);
  }
}
