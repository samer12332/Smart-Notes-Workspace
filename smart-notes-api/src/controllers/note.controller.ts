import { Types } from "mongoose";
import type { Request, Response } from "express";

import { Note } from "../models/Note.model.js";
import { AppError } from "../utils/AppError.js";
import { catchAsync } from "../utils/catchAsync.js";
import { getPagination, getPaginationMeta } from "../utils/pagination.js";

function getUserId(req: Request): string {
    if (!req.user) {
        throw new AppError("You are not logged in", 401);
    }

    return req.user.id;
}

function getNoteId(req: Request): string {
    const noteId = req.params.id;

    if (!noteId || typeof noteId !== "string") {
        throw new AppError("Invalid note ID", 400);
    }

    return noteId;
}

function getAllowedNoteUpdates(body: Request["body"]) {
    const allowedUpdates: {
        title?: string;
        content?: string;
        category?: string;
        tags?: string[];
        status?: string;
        isPinned?: boolean;
    } = {};

    if (body.title !== undefined) {
        allowedUpdates.title = body.title;
    }

    if (body.content !== undefined) {
        allowedUpdates.content = body.content;
    }

    if (body.category !== undefined) {
        allowedUpdates.category = body.category;
    }

    if (body.tags !== undefined) {
        allowedUpdates.tags = body.tags;
    }

    if (body.status !== undefined) {
        allowedUpdates.status = body.status;
    }

    if (body.isPinned !== undefined) {
        allowedUpdates.isPinned = body.isPinned;
    }

    return allowedUpdates;
}

function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const createNoteController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = getUserId(req);

        const note = await Note.create({
            title: req.body.title,
            content: req.body.content,
            category: req.body.category || "General",
            tags: req.body.tags || [],
            status: req.body.status || "active",
            isPinned: req.body.isPinned || false,
            userId: new Types.ObjectId(userId),
        });

        res.status(201).json({
            success: true,
            message: "Note created successfully",
            data: {
                note,
            },
        });
    },
);

export const getNotesController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = getUserId(req);

        const {
            search,
            category,
            status,
            sortBy = "createdAt",
            sortOrder = "desc",
        } = req.query;

        const filter: Record<string, unknown> = {
            userId: new Types.ObjectId(userId),
        };

        if (typeof search === "string" && search.trim()) {
            const safeSearch = escapeRegExp(search.trim());

            filter.$or = [
                { title: { $regex: safeSearch, $options: "i" } },
                { content: { $regex: safeSearch, $options: "i" } },
                { category: { $regex: safeSearch, $options: "i" } },
                { tags: { $regex: safeSearch, $options: "i" } },
            ];
        }

        if (typeof category === "string" && category.trim()) {
            filter.category = category.trim();
        }

        if (typeof status === "string" && status.trim()) {
            filter.status = status.trim();
        }

        const { pageNumber, limitNumber, skip } = getPagination(req);

        const sortField = typeof sortBy === "string" ? sortBy : "createdAt";
        const sortDirection = sortOrder === "asc" ? 1 : -1;
        const sortConfig: Record<string, 1 | -1> = {};

        if (sortField === "isPinned") {
            sortConfig.isPinned = sortDirection;
        } else {
            sortConfig.isPinned = -1;
            sortConfig[sortField] = sortDirection;
        }

        if (sortField !== "updatedAt") {
            sortConfig.updatedAt = -1;
        }

        if (sortField !== "createdAt") {
            sortConfig.createdAt = -1;
        }

        const notes = await Note.find(filter)
            .sort(sortConfig)
            .skip(skip)
            .limit(limitNumber);

        const totalNotes = await Note.countDocuments(filter);

        res.status(200).json({
            success: true,
            results: notes.length,
            pagination: getPaginationMeta(totalNotes, pageNumber, limitNumber),
            data: {
                notes,
            },
        });
    },
);

export const getNoteByIdController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = getUserId(req);
        const noteId = getNoteId(req);

        const note = await Note.findOne({
            _id: new Types.ObjectId(noteId),
            userId: new Types.ObjectId(userId),
        });

        if (!note) {
            throw new AppError("Note not found", 404);
        }

        res.status(200).json({
            success: true,
            data: {
                note,
            },
        });
    },
);

export const updateNoteController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = getUserId(req);
        const noteId = getNoteId(req);

        const allowedUpdates = getAllowedNoteUpdates(req.body);

        const note = await Note.findOneAndUpdate(
            {
                _id: new Types.ObjectId(noteId),
                userId: new Types.ObjectId(userId),
            },
            allowedUpdates,
            {
                new: true,
                runValidators: true,
            },
        );

        if (!note) {
            throw new AppError("Note not found", 404);
        }

        res.status(200).json({
            success: true,
            message: "Note updated successfully",
            data: {
                note,
            },
        });
    },
);

export const deleteNoteController = catchAsync(
    async (req: Request, res: Response) => {
        const userId = getUserId(req);
        const noteId = getNoteId(req);

        const note = await Note.findOneAndDelete({
            _id: new Types.ObjectId(noteId),
            userId: new Types.ObjectId(userId),
        });

        if (!note) {
            throw new AppError("Note not found", 404);
        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });
    },
);
