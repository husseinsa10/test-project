#!/usr/bin/env ts-node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("../src/polyfills/crypto.polyfill");
const core_1 = require("@nestjs/core");
const app_module_1 = require("../src/app.module");
const seeder_service_1 = require("../src/database/seeds/seeder.service");
async function main() {
    console.log('🌱 Starting database seeding process...');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const seederService = app.get(seeder_service_1.SeederService);
    try {
        const command = process.argv[2];
        if (command === 'clear') {
            console.log('🗑️  Clearing database...');
            await seederService.clearAll();
            console.log('✅ Database cleared successfully!');
        }
        else {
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
    }
    catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    }
    finally {
        await app.close();
    }
}
main().catch((error) => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
});
//# sourceMappingURL=seed-database.js.map