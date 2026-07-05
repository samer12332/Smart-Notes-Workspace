import type { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError.js";

export function validateRequest(
    req: Request,
    _res: Response,
    next: NextFunction,
) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);

        next(new AppError(errorMessages.join(", "), 400));
        return;
    }

    next();
}
