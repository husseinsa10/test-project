import { User } from '../../modules/users/entities/user.entity';
export declare const userSeeds: Partial<User>[];
export declare const hashUserPasswords: (users: Partial<User>[]) => Promise<Partial<User>[]>;
