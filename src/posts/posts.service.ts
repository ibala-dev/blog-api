  import {
    Injectable,
    NotFoundException,
    Inject,
  } from '@nestjs/common';
  import { DATABASE } from '../database/database.provider';
  import { posts } from '../database/posts.schema';
  import { eq } from 'drizzle-orm';
  import { CreatePostDto } from '../dto/create-post.dto';
  import { UpdatePostDto } from '../dto/update-post.dto';
  @Injectable()
  export class PostsService {
    constructor(
      @Inject(DATABASE)
      private readonly db: any,
    ) {}

    async findAll() {
      return this.db.select().from(posts);
    }
    async findOne(id: number) {
      const [post] = await this.db
        .select()
        .from(posts)
        .where(eq(posts.id, id));

      if (!post) {
        throw new NotFoundException(
          `Post with id ${id} not found`,
        );
      }

      return post;
    }

    async create(dto: CreatePostDto) {
      const [post] = await this.db
        .insert(posts)
        .values({
          title: dto.title,
          content: dto.content,
          author: dto.author,
        })
        .returning();

      return post;
    }

    async update(id: number, dto: UpdatePostDto) {
      await this.findOne(id);

      const [updatedPost] = await this.db
        .update(posts)
        .set(dto)
        .where(eq(posts.id, id))
        .returning();

      return updatedPost;
    }

    async remove(id: number) {
      await this.findOne(id);

      await this.db
        .delete(posts)
        .where(eq(posts.id, id));

      return {
        message: 'Post deleted successfully',
      };
    }
  }
