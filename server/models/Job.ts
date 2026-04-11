import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
    title: string;
    experience: string;
    location: string;
    type: string;
    tags: string[];
    isDeleted: boolean;
}

const JobSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        experience: { type: String, required: true },
        location: { type: String, required: true },
        type: { type: String, required: true }, // e.g., 'Full-time', 'Part-time'
        tags: [{ type: String }],
        isDeleted: { type: Boolean, default: false }
    },
    { timestamps: true }
);

const Job = (mongoose.models.Job as mongoose.Model<IJob>) || mongoose.model<IJob>("Job", JobSchema);
export default Job;
