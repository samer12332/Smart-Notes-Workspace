import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { getNotes } from "../api/notesApi";
import { useAppSelector } from "../app/hooks";
import type { Note } from "../features/notes/noteTypes";
import { getErrorMessage } from "../utils/getErrorMessage";

type NoteStats = {
    total: number;
    active: number;
    draft: number;
    archived: number;
    pinned: number;
};

const DASHBOARD_QUERY_PARAMS = {
    page: 1,
    limit: 50,
    sortBy: "updatedAt" as const,
    sortOrder: "desc" as const,
};

function formatDate(value: string) {
    return new Date(value).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function calculateStats(notes: Note[]): NoteStats {
    return notes.reduce<NoteStats>(
        (stats, note) => {
            stats.total += 1;
            stats[note.status] += 1;

            if (note.isPinned) {
                stats.pinned += 1;
            }

            return stats;
        },
        {
            total: 0,
            active: 0,
            draft: 0,
            archived: 0,
            pinned: 0,
        },
    );
}

function sortByUpdatedDate(notes: Note[]) {
    return [...notes].sort((firstNote, secondNote) => {
        return (
            new Date(secondNote.updatedAt).getTime() -
            new Date(firstNote.updatedAt).getTime()
        );
    });
}

function getRecentNotes(notes: Note[]) {
    return sortByUpdatedDate(notes).slice(0, 5);
}

function getPinnedNotes(notes: Note[]) {
    return sortByUpdatedDate(notes).filter((note) => note.isPinned).slice(0, 4);
}

function getStatusClassName(status: Note["status"]) {
    if (status === "active") {
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
    }

    if (status === "draft") {
        return "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300";
    }

    return "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200";
}

function DashboardPage() {
    const user = useAppSelector((state) => state.auth.user);

    const notesQuery = useQuery({
        queryKey: ["notes", "dashboard-overview"],
        queryFn: () => getNotes(DASHBOARD_QUERY_PARAMS),
    });

    const notes = notesQuery.data?.data.notes ?? [];
    const stats = calculateStats(notes);
    const recentNotes = getRecentNotes(notes);
    const pinnedNotes = getPinnedNotes(notes);

    return (
        <main className="px-4 py-8 sm:py-10">
            <section className="mx-auto max-w-6xl space-y-8">
                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 px-6 py-8 text-white dark:from-slate-100 dark:via-slate-200 dark:to-slate-300 dark:text-slate-950 sm:px-8">
                        <p className="text-sm font-medium text-slate-200 dark:text-slate-700">
                            Welcome back
                        </p>

                        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                            {user?.name || "Smart Notes User"}
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm text-slate-200 dark:text-slate-700 sm:text-base">
                            Keep your workspace moving with quick access to new
                            ideas, recent edits, and the notes that matter most
                            today.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                to="/notes/create"
                                className="rounded-lg bg-white px-4 py-2 font-medium text-slate-950 transition hover:bg-slate-200 dark:bg-slate-950 dark:text-slate-50 dark:hover:bg-slate-800"
                            >
                                Create Note
                            </Link>

                            <Link
                                to="/notes"
                                className="rounded-lg border border-white/40 px-4 py-2 font-medium text-white transition hover:bg-white/10 dark:border-slate-700 dark:text-slate-950 dark:hover:bg-slate-100/60"
                            >
                                View Notes
                            </Link>

                            <Link
                                to="/profile"
                                className="rounded-lg border border-white/40 px-4 py-2 font-medium text-white transition hover:bg-white/10 dark:border-slate-700 dark:text-slate-950 dark:hover:bg-slate-100/60"
                            >
                                Profile
                            </Link>
                        </div>
                    </div>
                </section>

                {notesQuery.isLoading && (
                    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <div className="space-y-4">
                            <div className="h-5 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
                                    >
                                        <div className="h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                                        <div className="mt-4 h-8 w-14 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {notesQuery.isError && (
                    <section className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                        <h2 className="text-lg font-semibold">
                            Unable to load dashboard data
                        </h2>
                        <p className="mt-2 text-sm">
                            {getErrorMessage(notesQuery.error)}
                        </p>
                    </section>
                )}

                {!notesQuery.isLoading && !notesQuery.isError && (
                    <>
                        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Total notes
                                </p>
                                <p className="mt-3 text-3xl font-bold">
                                    {stats.total}
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Active notes
                                </p>
                                <p className="mt-3 text-3xl font-bold">
                                    {stats.active}
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Draft notes
                                </p>
                                <p className="mt-3 text-3xl font-bold">
                                    {stats.draft}
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Archived notes
                                </p>
                                <p className="mt-3 text-3xl font-bold">
                                    {stats.archived}
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Pinned notes
                                </p>
                                <p className="mt-3 text-3xl font-bold">
                                    {stats.pinned}
                                </p>
                            </article>
                        </section>

                        {notes.length === 0 ? (
                            <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
                                <h2 className="text-2xl font-semibold">
                                    No notes yet
                                </h2>
                                <p className="mt-3 text-slate-600 dark:text-slate-300">
                                    Start your workspace with a first note and
                                    your dashboard will fill in automatically.
                                </p>
                                <Link
                                    to="/notes/create"
                                    className="mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 font-medium text-white dark:bg-slate-100 dark:text-slate-950"
                                >
                                    Create Note
                                </Link>
                            </section>
                        ) : (
                            <div className="grid gap-8 xl:grid-cols-[1.65fr_1fr]">
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <h2 className="text-xl font-semibold">
                                                Recent notes
                                            </h2>
                                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                                Your latest updates across the
                                                workspace.
                                            </p>
                                        </div>

                                        <Link
                                            to="/notes"
                                            className="text-sm font-medium text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
                                        >
                                            View all
                                        </Link>
                                    </div>

                                    <div className="mt-6 space-y-4">
                                        {recentNotes.map((note) => (
                                            <Link
                                                key={note._id}
                                                to={`/notes/${note._id}`}
                                                className="block rounded-2xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-950"
                                            >
                                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <h3 className="text-lg font-semibold">
                                                                {note.title}
                                                            </h3>
                                                            {note.isPinned && (
                                                                <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                                                                    Pinned
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                                            {note.category ||
                                                                "Uncategorized"}
                                                        </p>
                                                    </div>

                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span
                                                            className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${getStatusClassName(note.status)}`}
                                                        >
                                                            {note.status}
                                                        </span>
                                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                                            Updated{" "}
                                                            {formatDate(
                                                                note.updatedAt,
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </section>

                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                                    <div>
                                        <h2 className="text-xl font-semibold">
                                            Pinned notes
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                            Quick access to your priority notes.
                                        </p>
                                    </div>

                                    {pinnedNotes.length === 0 ? (
                                        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                                            No pinned notes yet. Pin important
                                            notes from the notes list or note
                                            editor to keep them close.
                                        </div>
                                    ) : (
                                        <div className="mt-6 space-y-3">
                                            {pinnedNotes.map((note) => (
                                                <Link
                                                    key={note._id}
                                                    to={`/notes/${note._id}`}
                                                    className="block rounded-2xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-950"
                                                >
                                                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                        {note.category ||
                                                            "Uncategorized"}
                                                    </p>
                                                    <h3 className="mt-1 font-semibold">
                                                        {note.title}
                                                    </h3>
                                                    <div className="mt-3 flex items-center justify-between gap-3">
                                                        <span
                                                            className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${getStatusClassName(note.status)}`}
                                                        >
                                                            {note.status}
                                                        </span>
                                                        <span className="text-xs text-slate-500 dark:text-slate-400">
                                                            {formatDate(
                                                                note.updatedAt,
                                                            )}
                                                        </span>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </section>
                            </div>
                        )}
                    </>
                )}
            </section>
        </main>
    );
}

export default DashboardPage;
