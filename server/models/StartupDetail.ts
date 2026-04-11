import mongoose from "mongoose";

const startupDetailSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Manager" },
        companyName: { type: String, required: true },
        industry: { type: String, required: true },
        contactNumber: { type: String, required: true },
        completedProfile: { type: Boolean, default: true }
    },
    { timestamps: true }
);

export default mongoose.models.StartupDetail || mongoose.model("StartupDetail", startupDetailSchema);
