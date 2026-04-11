import { Request, Response, NextFunction, RequestHandler } from "express";

export const requireRole = (allowedRoles: string[]): RequestHandler => {
    return (req, res, next) => {
        // Because auth middleware might not exist yet, we will assume the caller passes userId/role
        // typically in standard setups via a bearer token. However, looking at the previous Auth flow,
        // it doesn't use JWTs heavily yet, it just queried via login and returned user.
        // We will read a 'X-User-Role' header for now to simulate the protected middleware, 
        // ensuring the frontend sends their role. Or 'authorization' if JWT is set.
        
        const userRole = req.headers['x-user-role'] as string;
        
        if (!userRole) {
            res.status(401).json({ success: false, message: "Unauthorized: Missing Role" });
            return;
        }

        if (userRole === 'admin') {
            next();
            return;
        }

        if (!allowedRoles.includes(userRole)) {
            res.status(403).json({ success: false, message: "Forbidden: Insufficient Permissions" });
            return;
        }

        next();
    };
};
