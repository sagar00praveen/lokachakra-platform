import { Request, Response, NextFunction } from "express";
import { registrationService } from "../services/registrationService";

export const registrationController = {
    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log("📥 Received RTW Registration request:", req.body);
            const registration = await registrationService.createRegistration(req.body);
            console.log("✅ Registration saved to DB:", registration._id);
            res.status(201).json({
                success: true,
                message: "Registration created successfully",
                data: registration,
            });
        } catch (error) {
            console.error("❌ Registration error:", error);
            next(error);
        }
    },

    createEcosystem: async (req: Request, res: Response, next: NextFunction) => {
        try {
            console.log("📥 Received Ecosystem Registration request:", req.body);
            const registration = await registrationService.createEcosystemRegistration(req.body);
            console.log("✅ Ecosystem Registration saved to DB:", registration._id);
            res.status(201).json({
                success: true,
                message: "Ecosystem registration created successfully",
                data: registration,
            });
        } catch (error) {
            console.error("❌ Ecosystem Registration error:", error);
            next(error);
        }
    },

    getAll: async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const registrations = await registrationService.getAllRegistrations();
            res.status(200).json({
                success: true,
                data: registrations,
            });
        } catch (error) {
            next(error);
        }
    },

    getAllEcosystem: async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const registrations = await registrationService.getAllEcosystemRegistrations();
            res.status(200).json({
                success: true,
                data: registrations,
            });
        } catch (error) {
            next(error);
        }
    },
};
