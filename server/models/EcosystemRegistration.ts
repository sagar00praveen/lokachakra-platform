import mongoose, { Schema, Document } from "mongoose";

export interface IEcosystemRegistration extends Document {
    fullName: string;
    email: string;
    countryCode: string;
    phone: string;
    city: string;
    state: string;
    country: string;
    linkedin?: string;
    experience: string;
    summary: string;
    background: string;
    roleSeeking: string;
    hybridPreference: string;
    tracks: string[];
    contributeLive: string;
    availableFrom: string;
    availableTo: string;
    timeFrom: string;
    timeTo: string;
    format: string;
    howHeard: string;
    exactSource?: string;
    driveLink: string;
}

const EcosystemRegistrationSchema: Schema = new Schema(
    {
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        countryCode: { type: String, required: true },
        phone: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        country: { type: String, required: true },
        linkedin: { type: String },
        experience: { type: String, required: true },
        summary: { type: String, required: true },
        background: { type: String, required: true },
        roleSeeking: { type: String, required: true },
        hybridPreference: { type: String, required: true },
        tracks: { type: [String], required: true },
        contributeLive: { type: String, required: true },
        availableFrom: { type: String, required: true },
        availableTo: { type: String, required: true },
        timeFrom: { type: String, required: true },
        timeTo: { type: String, required: true },
        format: { type: String, required: true },
        howHeard: { type: String, required: true },
        exactSource: { type: String },
        driveLink: { type: String, required: true },
    },
    { timestamps: true }
);

// Prevent re-initialization error during hot-reload
const EcosystemRegistration = mongoose.models.EcosystemRegistration || mongoose.model<IEcosystemRegistration>("EcosystemRegistration", EcosystemRegistrationSchema);

export default EcosystemRegistration;
