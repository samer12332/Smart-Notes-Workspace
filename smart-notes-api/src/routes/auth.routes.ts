import { Router } from "express";

import {
    getMeController,
    loginController,
    registerController,
} from "../controllers/auth.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import {
    loginValidator,
    registerValidator,
} from "../validators/auth.validator.js";

const router = Router();

router.post(
    "/register",
    registerValidator,
    validateRequest,
    registerController,
);

router.post("/login", loginValidator, validateRequest, loginController);

router.get("/me", protect, getMeController);

export default router;
