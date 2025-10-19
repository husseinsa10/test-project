import { Controller, Post, Delete, UseGuards } from '@nestjs/common';
import { SeederService } from './seeder.service';
import { JwtAuthGuard } from '../../modules/auth/guards/jwt-auth.guard';

@Controller('seeder')
@UseGuards(JwtAuthGuard)
export class SeederController {
  constructor(private readonly seederService: SeederService) {}

  @Post()
  async seed() {
    await this.seederService.seed();
    return {
      message: 'Database seeded successfully',
      timestamp: new Date().toISOString(),
    };
  }

  @Delete()
  async clear() {
    await this.seederService.clearAll();
    return {
      message: 'Database cleared successfully',
      timestamp: new Date().toISOString(),
    };
  }
}
