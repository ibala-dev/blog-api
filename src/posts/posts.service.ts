  import {
    Injectable,
    NotFoundException,
    Inject,
  } from '@nestjs/common';
  import { DATABASE } from '../database/database.provider';
  import { posts } from '../database/posts.schema';
  import { eq } from 'drizzle-orm';
  import { CreatePostDto } from './dto/create-post.dto';
  import {UpdatePostDto} from './dto/update-post.dto'
import { date } from 'drizzle-orm/pg-core';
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

    async create(createPostDto: CreatePostDto, user: any) {
    return this.db.insert(posts).values({
    title:createPostDto.title,
    content : createPostDto.content,
    author : user.name
  }).returning();
}
  async update(
  userId: number,
  postId: number,
  dto: UpdatePostDto,
)  {
      await this.findOne(postId);
      const [updatedPost] = await this.db
        .update(posts)
        .set(dto)
        .where(eq(posts.id, postId))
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
