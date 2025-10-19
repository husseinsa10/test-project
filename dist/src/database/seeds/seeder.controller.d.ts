import { SeederService } from './seeder.service';
export declare class SeederController {
    private readonly seederService;
    constructor(seederService: SeederService);
    seed(): Promise<{
        message: string;
        timestamp: string;
    }>;
    clear(): Promise<{
        message: string;
        timestamp: string;
    }>;
}
