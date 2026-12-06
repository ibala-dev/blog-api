import { Body, Controller, Get,Post,Query,Patch,Param,ParseIntPipe,Delete,UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service';
import { UpdatePostDto } from './dto/update-post.dto';
import { CreatePostDto } from './dto/create-post.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}
    @UseGuards(JwtAuthGuard)
    @Get()
    ListAll(@Query('posts') posts:string){
        return this.postsService.findAll()
    }
    @Get()
    findOne (@Query(':id')id:number){
        return this.postsService.findOne(id)
    }
    @Post()
    create(@Body() body:CreatePostDto) {
    return this.postsService.create(body);
}
    @Patch(':id')
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body:  UpdatePostDto,
    ) {
    return this.postsService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
    }
}
