import { Module } from '@nestjs/common';
import { TagsController } from './tags.controller';
import { TagsService } from './providers/tags.service';
import { MongooseModule } from '@nestjs/mongoose';
import { TagSchema } from './providers/tag.schema';
import { Tag } from './providers/tag.schema';

@Module({
  controllers: [TagsController],
  providers: [TagsService],
  imports: [
    MongooseModule.forFeature([{ name: Tag.name, schema: TagSchema }]),
  ],
})
export class TagsModule { }
