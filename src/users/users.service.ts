import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}


    async create(name: string, email: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    return this.userRepository.save(user);
  }

    async findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
    }

    async onModuleInit() {
    const existingUser = await this.findByEmail('demo@blog.com');

    if (!existingUser) {
      await this.create(
        'Demo User',
        'demo@blog.com',
        'Demo@123',
      );

      console.log('Demo user created successfully');
    }
  }
}
