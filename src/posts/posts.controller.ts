import { Controller, Get, Param, Post } from '@nestjs/common';
import { Body } from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { CreatePostDto } from './dtos/create-post.dto';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @Get()
    getPosts() {
        return this.postsService.getPosts();
    }

    @Get(':id')
    getPost(@Param('id') id: string) {
        return `post ${id} from controller`;
    }

    @Get('user/:userId')
    getUserPosts(@Param('userId') userId: number) {
        return this.postsService.getUserPosts(userId);
    }

    @Post()
    createPost(@Body() body: CreatePostDto) {
        return `post created ${body.title} ${body.content} from controller`;
    }
}
