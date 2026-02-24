import mongoose, { Schema, Document } from "mongoose";

export interface ITrack extends Document {
    name: string;
}

const TrackSchema: Schema = new Schema(
    {
        name: { type: String, required: true, unique: true },
    },
    { timestamps: true }
);

export default mongoose.models.Track || mongoose.model<ITrack>("Track", TrackSchema);
