import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
async create(@Body() body: any) {
  try {
    return await this.usersService.create(
      body.name,
      body.email,
      body.password,
    );
  } catch (error) {
    console.error('USER CREATION ERROR:', error);
    throw error;
  }
}
}