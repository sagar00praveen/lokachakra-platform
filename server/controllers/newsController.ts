import { Request, Response, NextFunction } from "express";
import News from "../models/News";

export const newsController = {
    getAll: async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const news = await News.find().sort({ createdAt: -1 });
            res.status(200).json({
                success: true,
                data: news,
            });
        } catch (error) {
            next(error);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const newsItem = new News(req.body);
            await newsItem.save();
            res.status(201).json({
                success: true,
                data: newsItem,
            });
        } catch (error) {
            next(error);
        }
    }
};
