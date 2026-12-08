  import {
    Controller,
    Get,
    Post,
    Patch,
    Delete,
    Body,
    Param,
    ParseIntPipe,
    Req,
    UseGuards,
  } from '@nestjs/common';
  import type { Request } from 'express';
  import { PostsService } from './posts.service';
  import { CreatePostDto } from './dto/create-post.dto';
  import { UpdatePostDto } from './dto/update-post.dto';
  import { JwtAuthGuard } from '../auth/jwt-auth.guard';
  import type { AuthenticatedRequest } from '../auth/authenticated-request.interface';
  @Controller('posts')
  @UseGuards(JwtAuthGuard)
  export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @Get()
    findAll() {
      return this.postsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.postsService.findOne(id);
    }

    @Post()
    create(@Req() req:AuthenticatedRequest, @Body() dto: CreatePostDto) {
        console.log('REQUEST BODY:', dto);
    console.log('AUTHENTICATED USER:', req.user);
      return this.postsService.create(dto,req.user);
    }

    @Patch(':id')
    update(
      @Req() req:any,
      @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdatePostDto,
    ) {
      return this.postsService.update(req.user.id, id, dto);
    }

    @Delete(':id')
    remove(@Req() req:any, @Param('id', ParseIntPipe) id: number) {
      return this.postsService.remove(req.user.id);
    }
  }
