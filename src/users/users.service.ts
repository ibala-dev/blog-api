import {
  Injectable,
  Inject,ConflictException
} from '@nestjs/common';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';

import { DATABASE } from '../database/database.provider';
import { user } from '../database/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @Inject(DATABASE)
    private readonly db: any,
  ) {}

  // Create user
 async create(
  name: string,
  email: string,
  password: string,
) {
  const existingUser = await this.findByEmail(email);

  if (existingUser) {
    throw new ConflictException('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const [newUser] = await this.db
    .insert(user)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({
      id: user.id,
      name: user.name,
      email: user.email,
    });

  return newUser;
}
  // Find user by email
  async findByEmail(email: string) {
    const [existingUser] = await this.db
      .select()
      .from(user)
      .where(eq(user.email, email));

    return existingUser ?? null;
  }


}
