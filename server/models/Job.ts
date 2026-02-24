import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
    title: string;
    experience: string;
    location: string;
    type: string;
    tags: string[];
}

const JobSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        experience: { type: String, required: true },
        location: { type: String, required: true },
        type: { type: String, required: true }, // e.g., 'Full-time', 'Part-time'
        tags: [{ type: String }],
    },
    { timestamps: true }
);

export default mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema);
