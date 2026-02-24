import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IManager extends Document {
    email: string;
    password: string;
    role: string;
    comparePassword(password: string): Promise<boolean>;
}

const ManagerSchema: Schema = new Schema(
    {
        email: { type: String, required: true, unique: true, trim: true },
        password: { type: String, required: true },
        role: { type: String, default: "manager" },
    },
    { timestamps: true }
);

// Hash password before saving
ManagerSchema.pre<IManager>("save", async function () {
    if (!this.isModified("password")) return;
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error: any) {
        throw error;
    }
});

// Compare password method
ManagerSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password);
};

export default mongoose.models.Manager || mongoose.model<IManager>("Manager", ManagerSchema);
