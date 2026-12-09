import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { Public } from '../auth/public.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post()
  create(@Body() body: any) {
    return this.usersService.create(
      body.name,
      body.email,
      body.password,
    );
  }
}