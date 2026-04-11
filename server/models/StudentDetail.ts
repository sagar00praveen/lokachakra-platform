import mongoose from "mongoose";

const studentDetailSchema = new mongoose.Schema(
    {
        email: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        age: { type: Number },
        address: { type: String },
        phoneNumber: { type: String }
    },
    { 
        timestamps: true,
        collection: "lokachakra_student_details" 
    }
);

export default mongoose.models.StudentDetail || mongoose.model("StudentDetail", studentDetailSchema);
