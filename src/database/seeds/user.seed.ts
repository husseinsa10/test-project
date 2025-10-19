import { User } from '../../modules/users/entities/user.entity';
import * as bcrypt from 'bcryptjs';

export const userSeeds: Partial<User>[] = [
  {
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    isActive: true,
  },
  {
    email: 'john.doe@example.com',
    password: 'password123',
    firstName: 'John',
    lastName: 'Doe',
    isActive: true,
  },
  {
    email: 'jane.smith@example.com',
    password: 'password123',
    firstName: 'Jane',
    lastName: 'Smith',
    isActive: true,
  },
  {
    email: 'bob.wilson@example.com',
    password: 'password123',
    firstName: 'Bob',
    lastName: 'Wilson',
    isActive: true,
  },
  {
    email: 'alice.brown@example.com',
    password: 'password123',
    firstName: 'Alice',
    lastName: 'Brown',
    isActive: false,
  },
];

export const hashUserPasswords = async (
  users: Partial<User>[],
): Promise<Partial<User>[]> => {
  return Promise.all(
    users.map(async (user) => ({
      ...user,
      password: await bcrypt.hash(user.password!, 10),
    })),
  );
};
