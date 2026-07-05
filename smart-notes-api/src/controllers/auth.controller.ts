import type { Request, Response } from "express";

import { User } from "../models/User.model.js";
import { AppError } from "../utils/AppError.js";
import { catchAsync } from "../utils/catchAsync.js";
import { generateToken } from "../utils/generateToken.js";

export const registerController = catchAsync(
    async (req: Request, res: Response) => {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            throw new AppError("Email is already registered", 409);
        }

        const user = await User.create({
            name,
            email,
            password,
        });

        const token = generateToken(user.id);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
                token,
            },
        });
    },
);

export const loginController = catchAsync(
    async (req: Request, res: Response) => {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            throw new AppError("Invalid email or password", 401);
        }

        const isPasswordCorrect = await user.comparePassword(password);

        if (!isPasswordCorrect) {
            throw new AppError("Invalid email or password", 401);
        }

        const token = generateToken(user.id);

        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            data: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
                token,
            },
        });
    },
);

export const getMeController = catchAsync(
    async (req: Request, res: Response) => {
        res.status(200).json({
            success: true,
            data: {
                user: req.user,
            },
        });
    },
);
