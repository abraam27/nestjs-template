import { Injectable } from '@nestjs/common';
import { UsersService } from '../../users/providers/users.service';

@Injectable()
export class PostsService {
    constructor(private readonly usersService: UsersService) {}
    getPosts() {
        return 'posts';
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

    createPost(title: string, content: string) {
        return `post created ${title} ${content}`;
    }
}