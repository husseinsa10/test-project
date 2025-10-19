"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("../../polyfills/crypto.polyfill");
const core_1 = require("@nestjs/core");
const app_module_1 = require("../../app.module");
const seeder_service_1 = require("./seeder.service");
async function runSeeder() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const seederService = app.get(seeder_service_1.SeederService);
    try {
        await seederService.seed();
        console.log('✅ Database seeding completed successfully!');
    }
    catch (error) {
        console.error('❌ Database seeding failed:', error);
        process.exit(1);
    }
    finally {
        await app.close();
    }
}
async function clearDatabase() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const seederService = app.get(seeder_service_1.SeederService);
    try {
        await seederService.clearAll();
        console.log('✅ Database cleared successfully!');
    }
    catch (error) {
        console.error('❌ Database clearing failed:', error);
        process.exit(1);
    }
    finally {
        await app.close();
    }
}
const command = process.argv[2];
if (command === 'clear') {
    clearDatabase();
}
else {
    runSeeder();
}
//# sourceMappingURL=seed.command.js.map