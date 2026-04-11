import { Request, Response, NextFunction } from "express";
import Job from "../models/Job";

export const jobsController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const query: any = { isDeleted: false };
            if (req.query.postedBy) {
                query.postedBy = req.query.postedBy;
            }
            const jobs = await Job.find(query).sort({ createdAt: -1 });
            res.status(200).json({ success: true, count: jobs.length, data: jobs });
        } catch (error) {
            next(error);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const job = await Job.create(req.body);
            res.status(201).json({ success: true, data: job });
        } catch (error) {
            next(error);
        }
    },

    deleteJob: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const jobId = req.params.id;
            const userRole = req.headers['x-user-role'] as string;

            if (userRole === 'admin') {
                // Admin can permanently delete
                await Job.findByIdAndDelete(jobId);
                res.status(200).json({ success: true, message: "Job permanently deleted by Admin." });
            } else if (['lokaHR', 'manager'].includes(userRole)) {
                // HR/Managers can only soft delete
                await Job.findByIdAndUpdate(jobId, { isDeleted: true });
                res.status(200).json({ success: true, message: "Job soft-deleted successfully." });
            } else {
                res.status(403).json({ success: false, message: "Forbidden: You cannot delete jobs." });
            }
        } catch (error) {
            next(error);
        }
    }
};
