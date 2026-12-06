import { Body, Controller, Get,Post,Query,Patch,Param,ParseIntPipe,Delete, Req } from '@nestjs/common';
import { PostsService } from './posts.service';
import { UpdatePostDto } from './dto/update-post.dto';
import { CreatePostDto } from './dto/create-post.dto';
import { Request } from 'express';
interface AuthenticatedRequest extends Request {
  user: {
    sub: number;
    email: string;
  };
}

@Controller('posts')
export class PostsController {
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
    update(@Req() req: AuthenticatedRequest,
    @Param('id', ParseIntPipe) id: number,
    @Body() body:  UpdatePostDto,
    ) {
    return this.postsService.update(id, body);
    }

    @Delete(':id')
    remove(@Req() req: AuthenticatedRequest,@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
    }
}
