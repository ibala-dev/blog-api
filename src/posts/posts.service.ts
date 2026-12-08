
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Inject,
} from '@nestjs/common';

import { DATABASE } from '../database/database.provider';
import { posts } from '../database/posts.schema';
import { user } from '../database/user.schema'

import { eq, and } from 'drizzle-orm';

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
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        createdAt: posts.createdAt,
        author: {
          id: user.id,
          name: user.name,
        },
      })
      .from(posts)
      .innerJoin(user, eq(posts.authorId, user.id));
  }

  
  async findOne(id: number) {
    const [post] = await this.db
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        createdAt: posts.createdAt,
        author: {
          id: user.id,
          name: user.name,
        },
      })
      .from(posts)
      .innerJoin(user, eq(posts.authorId, user.id))
      .where(eq(posts.id, id));

    if (!post) {
      throw new NotFoundException(`Post ${id} not found`);
    }

    return post;
  }


  async create(dto: CreatePostDto, currentUser: any) {
    const [post] = await this.db
      .insert(posts)
      .values({
        title: dto.title,
        content: dto.content,
        authorId: currentUser.id,
      })
      .returning();

    return post;
  }


  async update(
    userId: number,
    postId: number,
    dto: UpdatePostDto,
  ) {
    const [existingPost] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, postId));

    if (!existingPost) {
      throw new NotFoundException('Post not found');
    }

    if (existingPost.authorId !== userId) {
      throw new ForbiddenException(
        'You cannot edit this post',
      );
    }

    const [updatedPost] = await this.db
      .update(posts)
      .set(dto)
      .where(
        and(
          eq(posts.id, postId),
          eq(posts.authorId, userId),
        ),
      )
      .returning();

    return updatedPost;
  }


  async remove(userId: number, postId: number) {
    const [existingPost] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, postId));

    if (!existingPost) {
      throw new NotFoundException('Post not found');
    }

    if (existingPost.authorId !== userId) {
      throw new ForbiddenException(
        'You cannot delete this post',
      );
    }

    await this.db
      .delete(posts)
      .where(
        and(
          eq(posts.id, postId),
          eq(posts.authorId, userId),
        ),
      );

    return {
      message: 'Post deleted successfully',
    };
  }
}
