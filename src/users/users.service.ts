import {
  Injectable,
  Inject,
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
    const hashedPassword = await bcrypt.hash(password, 10);

    const [newUser] = await this.db
      .insert(user)
      .values({
        name,
        email,
        password: hashedPassword,
      })
      .returning();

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
