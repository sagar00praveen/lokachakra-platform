import mongoose, { Schema, Document } from "mongoose";

export interface INews extends Document {
    title: string;
    category: string;
    date: string;
    content: string;
    imageUrl?: string;
}

const NewsSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        category: { type: String, required: true },
        date: { type: String, required: true },
        content: { type: String, required: true },
        imageUrl: { type: String },
    },
    { timestamps: true }
);

export default mongoose.models.News || mongoose.model<INews>("News", NewsSchema);
