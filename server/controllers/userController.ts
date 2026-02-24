import { Request, Response, NextFunction } from "express";
import { userService } from "../services/userService";

export const userController = {
    async getUsers(_req: Request, res: Response, next: NextFunction) {
        try {
            const users = await userService.getAllUsers();
            res.json(users);
        } catch (error) {
            next(error);
        }
    },

    async createUser(req: Request, res: Response, next: NextFunction) {
        try {
            const user = await userService.createUser(req.body);
            res.status(201).json(user);
        } catch (error) {
            next(error);
        }
    },
};
