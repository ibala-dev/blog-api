import { Injectable,NotFoundException } from '@nestjs/common';
import { Post } from './post.entity';
import { updatePostDto } from './dto/update-post.dto';
import { Repository } from 'typeorm';
import { InjectRepository} from '@nestjs/typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class PostsService {
  constructor(
      @InjectRepository(User)
      private userRepository: Repository<User>,
    ) {}
    private posts:Post [] = []
    private nextId = 1
 
    findAll():Post[]{
        return this.posts;
    }

     findOne(id: number): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    return post;
  }
    create(dto: { title: string; content: string }): Post {
    const post: Post = {
      id: this.nextId++,
      title: dto.title,
      content: dto.content,
      author: 'Anonymous', 
      createdAt: new Date(),
    };
    this.posts.push(post);
    return post;
  }

  update(id: number, dto: updatePostDto): Post {
    const post = this.findOne(id); 
    Object.assign(post, dto);
    return post;
  }

  remove(id: number): void {
    const post = this.findOne(id); // throws 404 if missing
    this.posts = this.posts.filter((p) => p.id !== post.id);
  }
}

