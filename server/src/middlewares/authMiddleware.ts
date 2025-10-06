import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../configs/config.js";

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: string;
            };
        }
    }
}

export const authenticateToken = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (token == null)
        return res.sendStatus(401).json({ message: "Authentication required" });

    jwt.verify(token, config.accessToken as string, (err, decoded) => {
        if (err)
            return res
                .sendStatus(403)
                .json({ message: "Invalid or expired token" });

        const user = decoded as { userId: string };
        req.user = user;
        next();
    });
};
