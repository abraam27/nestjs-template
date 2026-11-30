import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tag } from './tag.schema';
import { CreateTagDto } from '../dtos/create-tag.dto';

@Injectable()
export class TagsService {
    constructor(
        @InjectModel(Tag.name) private tagModel: Model<Tag>
    ) {}

    async createTag(createTagDto: CreateTagDto) {
        const tag = new this.tagModel(createTagDto);
        return await tag.save();
    }
}
