import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import noteRoutes from "./routes/note.routes.js";
import { globalErrorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/notFound.middleware.js";

export const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Smart Notes API is running",
    });
});

app.use("/auth", authRoutes);
app.use("/notes", noteRoutes);

app.use(notFoundMiddleware);
app.use(globalErrorMiddleware);
