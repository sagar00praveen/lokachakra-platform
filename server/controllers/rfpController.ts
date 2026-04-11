import { Request, Response, NextFunction } from "express";
import RfpBid from "../models/RfpBid";

export const rfpController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query: any = { isDeleted: false };
            if (req.query.postedBy) {
                query.postedBy = req.query.postedBy;
            }
            const bids = await RfpBid.find(query).sort({ createdAt: -1 });
            res.status(200).json({ success: true, count: bids.length, data: bids });
        } catch (error) {
            next(error);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const bid = await RfpBid.create(req.body);
            res.status(201).json({ success: true, data: bid });
        } catch (error) {
            next(error);
        }
    }
};
