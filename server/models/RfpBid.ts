import mongoose from "mongoose";

const rfpBidSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        budgetRange: { type: String, required: true },
        domain: { type: String, required: true },
        requirements: [{ type: String }],
        deadline: { type: Date, required: true },
        status: { type: String, default: "open" },
        isDeleted: { type: Boolean, default: false }
    },
    { timestamps: true }
);

export default mongoose.models.RfpBid || mongoose.model("RfpBid", rfpBidSchema);
