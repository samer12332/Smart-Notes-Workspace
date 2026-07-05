import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDB() {
    try {
        if (!env.mongoUri) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(env.mongoUri);

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed", error);
        process.exit(1);
    }
}
