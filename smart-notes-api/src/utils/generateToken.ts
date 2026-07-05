import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env.js";

export function generateToken(userId: string): string {
    if (!env.jwtSecret) {
        throw new Error("JWT_SECRET is missing in .env file");
    }

    const options: SignOptions = {
        expiresIn: env.jwtExpiresIn as NonNullable<SignOptions["expiresIn"]>,
    };

    return jwt.sign({ userId }, env.jwtSecret, options);
}
