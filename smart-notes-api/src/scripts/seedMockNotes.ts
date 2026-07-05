import mongoose, { Types } from "mongoose";

import { env } from "../config/env.js";
import { Note, type NoteStatus } from "../models/Note.model.js";
import { User } from "../models/User.model.js";

const seedTag = "seeded-pagination";
const defaultEmail = "pagination-demo@example.com";
const defaultPassword = "password123";
const defaultName = "Pagination Demo";

type SeedOptions = {
    email: string;
    count: number;
};

function parseOptions(): SeedOptions {
    const email = process.argv[2] || defaultEmail;
    const countArg = Number(process.argv[3] || "24");
    const count = Number.isFinite(countArg) && countArg > 0 ? countArg : 24;

    return { email: email.toLowerCase(), count };
}

function buildMockNote(userId: Types.ObjectId, index: number) {
    const categories = ["Work", "Personal", "Ideas", "Study"];
    const statuses: NoteStatus[] = ["active", "draft", "archived"];
    const createdAt = new Date(Date.now() - index * 1000 * 60 * 60 * 6);
    const updatedAt = new Date(createdAt.getTime() + 1000 * 60 * 45);

    return {
        title: `Seed Note ${String(index + 1).padStart(2, "0")}`,
        content: `This is mock note ${index + 1} created for pagination and sorting tests.`,
        category: categories[index % categories.length],
        tags: [seedTag, `batch-${Math.floor(index / 6) + 1}`],
        status: statuses[index % statuses.length],
        isPinned: index % 7 === 0,
        userId,
        createdAt,
        updatedAt,
    };
}

async function ensureConnection() {
    if (!env.mongoUri) {
        throw new Error("MONGO_URI is missing in .env file");
    }

    await mongoose.connect(env.mongoUri);
}

async function ensureUser(email: string) {
    let user = await User.findOne({ email });

    if (!user) {
        user = await User.create({
            name: defaultName,
            email,
            password: defaultPassword,
        });
    }

    return user;
}

async function seedMockNotes() {
    const { email, count } = parseOptions();

    await ensureConnection();

    const user = await ensureUser(email);

    await Note.deleteMany({
        userId: user._id,
        tags: seedTag,
    });

    const notes = Array.from({ length: count }, (_, index) =>
        buildMockNote(user._id as Types.ObjectId, index),
    );

    await Note.insertMany(notes);

    console.log(`Seeded ${count} mock notes for ${email}`);
    console.log(`Login email: ${email}`);
    console.log(`Login password: ${defaultPassword}`);
}

seedMockNotes()
    .catch((error) => {
        console.error("Failed to seed mock notes", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
