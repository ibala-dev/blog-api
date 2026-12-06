import { Body, Controller, Get,Post,Query,Patch,Param,ParseIntPipe,Delete, Req,ForbiddenException, NotFoundException } from '@nestjs/common';
import { PostsService } from './posts.service';
import { UpdatePostDto } from './dto/update-post.dto';
import { CreatePostDto } from './dto/create-post.dto';
import { Request } from 'express';
import { posts } from '../database/posts.schema';
import { eq } from 'drizzle-orm';
interface AuthenticatedRequest extends Request {
  user: {
    sub: number;
    email: string;
  };
}

@Controller('posts')
export class PostsController {
    db: any;
    constructor(private readonly postsService: PostsService) {}
    @Get()
    ListAll(@Req() req: AuthenticatedRequest,@Query('posts') posts:string){
        return this.postsService.findAll()
    }
    @Get()
    findOne (@Req() req: AuthenticatedRequest,@Query(':id')id:number){
        return this.postsService.findOne(id)
    }
    @Post()
    create(@Req() req: AuthenticatedRequest,@Body() body:CreatePostDto) {
    return this.postsService.create(body);
}
    @Patch(':id')
    async update(userId: number, postId: number, dto: UpdatePostDto) {
  const [post] = await this.db
    .select()
    .from(posts)
    .where(eq(posts.id, postId));

  if (!post) {
    throw new NotFoundException('Post not found');
  }

  if (post.userId !== userId) {
    throw new ForbiddenException('You are not the author of this post');
  }

  return this.db
    .update(posts)
    .set(dto)
    .where(eq(posts.id, postId));
}

    @Delete(':id')
    remove(@Req() req: AuthenticatedRequest,@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
    }
}
