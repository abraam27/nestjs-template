import { Prop } from "@nestjs/mongoose";
import { SchemaFactory } from "@nestjs/mongoose";
import { Schema } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({
    collection: 'tags',
    versionKey: false,
    timestamps: {
        createdAt: 'createdAt',
        updatedAt: 'updatedAt',
    },
})
export class Tag extends Document {
    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: String, required: true, unique: true })
    slug: string;
}

export const TagSchema = SchemaFactory.createForClass(Tag);