import mongoose, {
    Schema,
    type Document,
    type Model,
    type Types,
} from "mongoose";

export type NoteStatus = "draft" | "active" | "archived";

export interface INote extends Document {
    title: string;
    content: string;
    category: string;
    tags: string[];
    status: NoteStatus;
    isPinned: boolean;
    userId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const noteSchema = new Schema<INote>(
    {
        title: {
            type: String,
            required: [true, "Note title is required"],
            trim: true,
            minlength: [2, "Title must be at least 2 characters"],
            maxlength: [120, "Title must not exceed 120 characters"],
        },

        content: {
            type: String,
            required: [true, "Note content is required"],
            trim: true,
            minlength: [2, "Content must be at least 2 characters"],
            maxlength: [10000, "Content must not exceed 10000 characters"],
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true,
            default: "General",
        },

        tags: {
            type: [String],
            default: [],
        },

        status: {
            type: String,
            enum: ["draft", "active", "archived"],
            default: "active",
        },

        isPinned: {
            type: Boolean,
            default: false,
        },

        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    },
);

noteSchema.index({
    title: "text",
    content: "text",
    category: "text",
    tags: "text",
});
noteSchema.index({ userId: 1, status: 1 });
noteSchema.index({ userId: 1, category: 1 });
noteSchema.index({ userId: 1, isPinned: -1, createdAt: -1 });

export const Note: Model<INote> = mongoose.model<INote>("Note", noteSchema);
