import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Manager from "../models/Manager";

const JWT_SECRET = process.env.JWT_SECRET || "lokachakra_secret_key";

export const authController = {
    managerLogin: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, password, role } = req.body;
            console.log(`🔑 Login attempt for: ${email} as ${role}`);

            if (!role) {
                return res.status(400).json({ success: false, message: "Role is required for login" });
            }

            // Allow either role if Recruiter / Startup is selected on the frontend
            const roleQuery = (role === 'recruiter' || role === 'startup') 
                ? { $in: ['recruiter', 'startup'] } 
                : role;

            const manager = await Manager.findOne({ email, role: roleQuery });
            if (!manager) {
                console.log(`❌ User not found with email and role: ${email} - ${role}`);
                return res.status(401).json({ success: false, message: "Invalid email, password, or role" });
            }

            const isMatch = await manager.comparePassword(password);
            console.log(`🔍 Password match for ${email}: ${isMatch}`);
            if (!isMatch) {
                return res.status(401).json({ success: false, message: "Invalid email, password, or role" });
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
