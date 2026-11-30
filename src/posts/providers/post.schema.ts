import { Schema } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { Prop } from "@nestjs/mongoose";
import { SchemaFactory } from "@nestjs/mongoose";
import { PostType } from "../enums/post-type.enum";
import { PostStatus } from "../enums/post-status.enum";
import { User } from "../../users/providers/user.schema";
import mongoose from "mongoose";
import { Tag } from "../../tags/providers/tag.schema";

@Schema({
    collection: 'posts',
    versionKey: false,
    timestamps: {
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
    },
})
export class Post extends Document {
    @Prop({ type: String, required: true })
    title: string;

    @Prop({ type: String, required: true, enum: PostType })
    postType: PostType;

    @Prop({ type: String, required: true, unique: true })
    slug: string;

    @Prop({ type: String, required: true, enum: PostStatus })
    status: PostStatus;

    @Prop({ type: String, required: false })
    content?: string;

    @Prop({ type: String, required: false })
    featuredImageUrl?: string;

    @Prop({ type: Date, required: false })
    publishOn?: Date;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
    author: User;

    @Prop({ type: [mongoose.Schema.Types.ObjectId], ref: 'Tag', required: false })
    tags?: Tag[];
}

export const PostSchema = SchemaFactory.createForClass(Post);