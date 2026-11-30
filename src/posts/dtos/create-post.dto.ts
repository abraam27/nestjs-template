import { IsArray, IsEnum, IsMongoId, IsNotEmpty, IsOptional, IsString, IsUrl } from "class-validator";
import { PostStatus } from "../enums/post-status.enum";
import { PostType } from "../enums/post-type.enum";

export class CreatePostDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsEnum(PostType)
    postType: PostType;

    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsEnum(PostStatus)
    status: PostStatus;

    @IsOptional()
    @IsString()
    content?: string;

    @IsOptional()
    @IsUrl()
    featuredImageUrl?: string;

    @IsOptional()
    @IsString()
    publishOn?: string;

    @IsString()
    @IsMongoId()
    author: string;

    @IsOptional()
    @IsArray()
    @IsMongoId({ each: true })
    tags?: string[];
}