import { Request, Response, NextFunction } from "express";
import Hackathon from "../models/Hackathon";

export const hackathonController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const hackathons = await Hackathon.find({ isDeleted: false }).sort({ createdAt: -1 });
            res.status(200).json({ success: true, count: hackathons.length, data: hackathons });
        } catch (error) {
            next(error);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const hackathon = await Hackathon.create(req.body);
            res.status(201).json({ success: true, data: hackathon });
        } catch (error) {
            next(error);
        }
    }
};
