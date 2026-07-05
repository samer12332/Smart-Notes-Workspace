import { body, param, query } from "express-validator";

const allowedStatuses = ["draft", "active", "archived"];
const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "title",
    "category",
    "status",
    "isPinned",
];

export const createNoteValidator = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ min: 2, max: 120 })
        .withMessage("Title must be between 2 and 120 characters"),

    body("content")
        .trim()
        .notEmpty()
        .withMessage("Content is required")
        .isLength({ min: 2, max: 10000 })
        .withMessage("Content must be between 2 and 10000 characters"),

    body("category")
        .optional()
        .trim()
        .isLength({ min: 2, max: 60 })
        .withMessage("Category must be between 2 and 60 characters"),

    body("tags").optional().isArray().withMessage("Tags must be an array"),

    body("tags.*")
        .optional()
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage("Each tag must be between 1 and 30 characters"),

    body("status")
        .optional()
        .isIn(allowedStatuses)
        .withMessage("Status must be one of: draft, active, archived"),

    body("isPinned")
        .optional()
        .isBoolean()
        .withMessage("isPinned must be true or false"),
];

export const updateNoteValidator = [
    param("id").isMongoId().withMessage("Invalid note ID"),

    body("title")
        .optional()
        .trim()
        .isLength({ min: 2, max: 120 })
        .withMessage("Title must be between 2 and 120 characters"),

    body("content")
        .optional()
        .trim()
        .isLength({ min: 2, max: 10000 })
        .withMessage("Content must be between 2 and 10000 characters"),

    body("category")
        .optional()
        .trim()
        .isLength({ min: 2, max: 60 })
        .withMessage("Category must be between 2 and 60 characters"),

    body("tags").optional().isArray().withMessage("Tags must be an array"),

    body("tags.*")
        .optional()
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage("Each tag must be between 1 and 30 characters"),

    body("status")
        .optional()
        .isIn(allowedStatuses)
        .withMessage("Status must be one of: draft, active, archived"),

    body("isPinned")
        .optional()
        .isBoolean()
        .withMessage("isPinned must be true or false"),
];

export const noteIdValidator = [
    param("id").isMongoId().withMessage("Invalid note ID"),
];

export const listNotesValidator = [
    query("search")
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage("Search must be between 1 and 100 characters"),

    query("category")
        .optional()
        .trim()
        .isLength({ min: 1, max: 60 })
        .withMessage("Category must be between 1 and 60 characters"),

    query("status")
        .optional()
        .isIn(allowedStatuses)
        .withMessage("Status must be one of: draft, active, archived"),

    query("sortBy")
        .optional()
        .isIn(allowedSortFields)
        .withMessage(
            "sortBy must be one of: createdAt, updatedAt, title, category, status, isPinned",
        ),

    query("sortOrder")
        .optional()
        .isIn(["asc", "desc"])
        .withMessage("sortOrder must be asc or desc"),

    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be a positive number"),

    query("limit")
        .optional()
        .isInt({ min: 1, max: 50 })
        .withMessage("Limit must be between 1 and 50"),
];
