import { Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './post.schema';
import { CreatePostDto } from '../dtos/create-post.dto';
@Injectable()
export class PostsService {
    constructor(
        @InjectModel(Post.name) private postModel: Model<Post>,
        private readonly usersService: UsersService
    ) {}

    async getPosts() {
        return await this.postModel.find().populate('author').populate('tags').exec();
    }

    getPost(id: string) {
        return `post ${id}`;
    }

    getUserPosts(userId: number) {
        const user = this.usersService.findOne(userId);
        return [
            {
                id: 1,
                title: 'Post 1',
                content: 'Content 1',
                user,
            },
            {
                id: 2,
                title: 'Post 2',
                content: 'Content 2',
                user,
            },
            {
                id: 3,
                title: 'Post 3',
                content: 'Content 3',
                user,
            },
        ]
    }   

    async createPost(createPostDto: CreatePostDto) {
        const post = new this.postModel(createPostDto);
        return await post.save();
    }
}