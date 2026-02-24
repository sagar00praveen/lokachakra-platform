import { Request, Response, NextFunction } from "express";
import Contact from "../models/Contact";

export const contactController = {
    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log("📥 Received Contact request:", req.body);
            const contact = new Contact(req.body);
            await contact.save();
            console.log("✅ Contact saved to DB:", contact._id);
            res.status(201).json({
                success: true,
                message: "Contact request submitted successfully",
                data: contact,
            });
        } catch (error) {
            console.error("❌ Contact error:", error);
            next(error);
        }
    },

    getAll: async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const contacts = await Contact.find().sort({ createdAt: -1 });
            res.status(200).json({
                success: true,
                data: contacts,
            });
        } catch (error) {
            next(error);
        }
    },
};
