#!/usr/bin/env ts-node

import '../src/polyfills/crypto.polyfill';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { SeederService } from '../src/database/seeds/seeder.service';

async function main() {
  console.log('🌱 Starting database seeding process...');

  const app = await NestFactory.createApplicationContext(AppModule);
  const seederService = app.get(SeederService);

  try {
    const command = process.argv[2];

    if (command === 'clear') {
      console.log('🗑️  Clearing database...');
      await seederService.clearAll();
      console.log('✅ Database cleared successfully!');
    } else {
      console.log('📦 Seeding database with initial data...');
      await seederService.seed();
      console.log('✅ Database seeded successfully!');
      console.log('\n📊 Seeded data summary:');
      console.log('   • 5 users (including admin)');
      console.log('   • 11 items (10 active, 1 discontinued)');
      console.log('   • 10 orders with various statuses');
      console.log('\n🔑 Default admin credentials:');
      console.log('   Email: admin@example.com');
      console.log('   Password: admin123');
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  } finally {
    await app.close();
  }
}

main().catch((error) => {
  console.error('❌ Unexpected error:', error);
  process.exit(1);
});
