"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeederService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeederService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../modules/users/entities/user.entity");
const item_entity_1 = require("../../modules/items/entities/item.entity");
const order_entity_1 = require("../../modules/orders/entities/order.entity");
const user_seed_1 = require("./user.seed");
const item_seed_1 = require("./item.seed");
const order_seed_1 = require("./order.seed");
let SeederService = SeederService_1 = class SeederService {
    userRepository;
    itemRepository;
    orderRepository;
    logger = new common_1.Logger(SeederService_1.name);
    constructor(userRepository, itemRepository, orderRepository) {
        this.userRepository = userRepository;
        this.itemRepository = itemRepository;
        this.orderRepository = orderRepository;
    }
    async seed() {
        this.logger.log('Starting database seeding...');
        try {
            await this.clearDatabase();
            await this.seedUsers();
            await this.seedItems();
            await this.seedOrders();
            this.logger.log('Database seeding completed successfully!');
        }
        catch (error) {
            this.logger.error('Error during database seeding:', error);
            throw error;
        }
    }
    async clearDatabase() {
        this.logger.log('Clearing existing data...');
        await this.orderRepository.createQueryBuilder().delete().execute();
        await this.itemRepository.createQueryBuilder().delete().execute();
        await this.userRepository.createQueryBuilder().delete().execute();
        this.logger.log('Database cleared successfully');
    }
    async seedUsers() {
        this.logger.log('Seeding users...');
        const hashedUsers = await (0, user_seed_1.hashUserPasswords)(user_seed_1.userSeeds);
        const users = this.userRepository.create(hashedUsers);
        await this.userRepository.save(users);
        this.logger.log(`${users.length} users seeded successfully`);
    }
    async seedItems() {
        this.logger.log('Seeding items...');
        const items = this.itemRepository.create(item_seed_1.itemSeeds);
        await this.itemRepository.save(items);
        this.logger.log(`${items.length} items seeded successfully`);
    }
    async seedOrders() {
        this.logger.log('Seeding orders...');
        const users = await this.userRepository.find();
        const items = await this.itemRepository.find();
        if (users.length === 0 || items.length === 0) {
            this.logger.warn('Cannot seed orders: no users or items found');
            return;
        }
        const orders = order_seed_1.orderSeeds.map((orderSeed, index) => {
            const user = users[index % users.length];
            const item = items[index % items.length];
            return this.orderRepository.create({
                ...orderSeed,
                userId: user.id,
                itemId: item.id,
            });
        });
        await this.orderRepository.save(orders);
        this.logger.log(`${orders.length} orders seeded successfully`);
    }
    async clearAll() {
        this.logger.log('Clearing all data...');
        await this.clearDatabase();
        this.logger.log('All data cleared successfully');
    }
};
exports.SeederService = SeederService;
exports.SeederService = SeederService = SeederService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(item_entity_1.Item)),
    __param(2, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeederService);
//# sourceMappingURL=seeder.service.js.map