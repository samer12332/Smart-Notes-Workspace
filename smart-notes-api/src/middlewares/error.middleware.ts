import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export function globalErrorMiddleware(
    error: Error | AppError,
    _req: Request,
    res: Response,
    _next: NextFunction,
) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    const status = error instanceof AppError ? error.status : "error";

    res.status(statusCode).json({
        success: false,
        status,
        message: error.message || "Something went wrong",
        stack: env.nodeEnv === "development" ? error.stack : undefined,
    });
}
