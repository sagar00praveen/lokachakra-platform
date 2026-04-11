import mongoose from "mongoose";

const recruiterDetailSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Manager" },
        companyName: { type: String, required: true },
        designation: { type: String, required: true },
        contactNumber: { type: String, required: true },
        completedProfile: { type: Boolean, default: true }
    },
    { timestamps: true }
);

export default mongoose.models.RecruiterDetail || mongoose.model("RecruiterDetail", recruiterDetailSchema);
