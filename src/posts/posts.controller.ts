
import {
  Injectable,
  Inject,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { DATABASE } from '../database/database.provider';
import { posts } from '../database/posts.schema';
import { eq } from 'drizzle-orm';

import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @Inject(DATABASE)
    private readonly db: any,
  ) {}  
  async findAll() {
    return this.db
      .select()
      .from(posts);
  }
  async findOne(postId: number) {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, postId));

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }
  async create(userId: number, dto: CreatePostDto) {
    const [post] = await this.db
      .insert(posts)
      .values({
        ...dto,
        userId,
      })
      .returning();

    return post;
  }
  async update(
    userId: number,
    postId: number,
    dto: UpdatePostDto,
  ) {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, postId));

    if (!post) {
      throw new NotFoundException('Post not found');
    }
    if (post.userId !== userId) {
      throw new ForbiddenException(
        'You are not the author of this post',
      );
    }
    const [updatedPost] = await this.db
      .update(posts)
      .set(dto)
      .where(eq(posts.id, postId))
      .returning();

    return updatedPost;
  }
  async remove(userId: number, postId: number) {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, postId));

    if (!post) {
      throw new NotFoundException('Post not found');
    }
    if (post.userId !== userId) {
      throw new ForbiddenException(
        'You are not the author of this post',
      );
    }
  const [deletedPost] = await this.db
      .delete(posts)
      .where(eq(posts.id, postId))
      .returning();

    return deletedPost;
  }
}
