import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", async (req, res) => {
    try {
        // Fetch directly from the MongoDB 'managers' collection 
        // This is a safe fallback in case the exact Mongoose model import path is unknown
        const managers = await mongoose.connection.collection("managers").find({}).toArray();

        // Strip out passwords for security before sending to the admin portal
        const safeManagers = managers.map(manager => {
            const { password, ...safeData } = manager;
            return safeData;
        });

        res.json({ success: true, data: safeManagers });
    } catch (error) {
        console.error("Error fetching managers collection:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
});

export default router;