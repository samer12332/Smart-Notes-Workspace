import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

import { env } from "../config/env.js";
import { User } from "../models/User.model.js";
import { AppError } from "../utils/AppError.js";
import { catchAsync } from "../utils/catchAsync.js";

interface TokenPayload extends JwtPayload {
    userId: string;
}

export const protect = catchAsync(
    async (req: Request, _res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError("You are not logged in", 401);
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            throw new AppError("Invalid authorization token", 401);
        }

        if (!env.jwtSecret) {
            throw new Error("JWT_SECRET is missing in .env file");
        }

        const decoded = jwt.verify(token, env.jwtSecret) as TokenPayload;

        const user = await User.findById(decoded.userId);

        if (!user) {
            throw new AppError("User no longer exists", 401);
        }

        req.user = {
            id: user.id,
            name: user.name,
            email: user.email,
        };

        next();
    },
);
