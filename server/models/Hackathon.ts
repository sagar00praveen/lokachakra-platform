import mongoose from "mongoose";

const hackathonSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        date: { type: Date, required: true },
        location: { type: String, required: true },
        registrationLink: { type: String },
        tags: [{ type: String }],
        postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Manager" },
        status: { type: String, default: "active" },
        isDeleted: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export default mongoose.models.Hackathon || mongoose.model("Hackathon", hackathonSchema);
