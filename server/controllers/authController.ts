import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Manager from "../models/Manager";

const JWT_SECRET = process.env.JWT_SECRET || "lokachakra_secret_key";

export const authController = {
    managerLogin: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password } = req.body;
            console.log(`🔑 Login attempt for: ${email}`);

            const manager = await Manager.findOne({ email });
            if (!manager) {
                console.log(`❌ Manager not found: ${email}`);
                return res.status(401).json({ success: false, message: "Invalid email or password" });
            }

            const isMatch = await manager.comparePassword(password);
            console.log(`🔍 Password match for ${email}: ${isMatch}`);
            if (!isMatch) {
                return res.status(401).json({ success: false, message: "Invalid email or password" });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: manager._id, email: manager.email, role: manager.role },
                JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.status(200).json({
                success: true,
                message: "Login successful",
                token,
                manager: {
                    id: manager._id,
                    email: manager.email,
                    role: manager.role
                }
            });
        } catch (error) {
            console.error("❌ Manager login error:", error);
            next(error);
        }
    }
};
