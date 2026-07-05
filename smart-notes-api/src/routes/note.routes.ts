import { Router } from "express";

import {
    createNoteController,
    deleteNoteController,
    getNoteByIdController,
    getNotesController,
    updateNoteController,
} from "../controllers/note.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { validateRequest } from "../middlewares/validate.middleware.js";

import {
    createNoteValidator,
    listNotesValidator,
    noteIdValidator,
    updateNoteValidator,
} from "../validators/note.validator.js";

const router = Router();

router.use(protect);

router
    .route("/")
    .get(listNotesValidator, validateRequest, getNotesController)
    .post(createNoteValidator, validateRequest, createNoteController);

router
    .route("/:id")
    .get(noteIdValidator, validateRequest, getNoteByIdController)
    .patch(updateNoteValidator, validateRequest, updateNoteController)
    .delete(noteIdValidator, validateRequest, deleteNoteController);

export default router;
