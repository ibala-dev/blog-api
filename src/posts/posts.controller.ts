import { Body, Controller, Get,Post,Query,Patch,Param,ParseIntPipe,Delete } from '@nestjs/common';
import { PostsService } from './posts.service';
@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}
    @Get()
    ListAll(@Query('posts') posts:string){
        return this.postsService.findAll()
    }
    @Get()
    findOne (@Query(':id')id:number){
        return this.postsService.findOne(id)
    }
    @Post()
    create(@Body() body: { title: string; content: string }) {
    return this.postsService.create(body);
}
    @Patch(':id')
    update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { title?: string; content?: string },
    ) {
    return this.postsService.update(id, body);
    }


    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
    }
}
