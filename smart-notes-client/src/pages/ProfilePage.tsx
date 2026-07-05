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

const PROFILE_QUERY_PARAMS = {
    page: 1,
    limit: 50,
    sortBy: "updatedAt" as const,
    sortOrder: "desc" as const,
};

function formatDate(value: string) {
    return new Date(value).toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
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

function getUniqueCategories(notes: Note[]) {
    return new Set(
        notes
            .map((note) => note.category.trim())
            .filter((category) => category.length > 0),
    ).size;
}

function getUniqueTags(notes: Note[]) {
    return new Set(
        notes.flatMap((note) =>
            note.tags
                .map((tag) => tag.trim())
                .filter((tag) => tag.length > 0),
        ),
    ).size;
}

function getMostRecentNoteDate(notes: Note[]) {
    if (notes.length === 0) {
        return null;
    }

    return notes.reduce((latestDate, note) => {
        const currentDate = new Date(note.updatedAt).getTime();

        return currentDate > latestDate ? currentDate : latestDate;
    }, 0);
}

function ProfilePage() {
    const user = useAppSelector((state) => state.auth.user);

    const notesQuery = useQuery({
        queryKey: ["notes", "profile-overview"],
        queryFn: () => getNotes(PROFILE_QUERY_PARAMS),
    });

    const notes = notesQuery.data?.data.notes ?? [];
    const stats = calculateStats(notes);
    const categoriesUsed = getUniqueCategories(notes);
    const tagsUsed = getUniqueTags(notes);
    const mostRecentNoteDate = getMostRecentNoteDate(notes);

    return (
        <main className="px-4 py-8 text-slate-900 dark:text-slate-50 sm:py-10">
            <section className="mx-auto max-w-6xl space-y-8">
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-2xl font-bold text-white dark:bg-slate-100 dark:text-slate-950">
                                    {(user?.name || "S").charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                        Profile
                                    </p>
                                    <h1 className="mt-1 text-3xl font-bold">
                                        {user?.name || "Unknown User"}
                                    </h1>
                                    <p className="mt-2 text-slate-600 dark:text-slate-300">
                                        {user?.email || "Unknown email"}
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300">
                                Signed in and ready to manage your workspace.
                            </div>
                        </div>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Authentication
                                </p>
                                <p className="mt-2 font-semibold">
                                    Authenticated
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Account type
                                </p>
                                <p className="mt-2 font-semibold">
                                    Standard User
                                </p>
                            </article>

                            <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Workspace
                                </p>
                                <p className="mt-2 font-semibold">
                                    Smart Notes Workspace
                                </p>
                            </article>
                        </div>
                    </section>

                    <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                        <h2 className="text-xl font-semibold">
                            Useful actions
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                            Move quickly between the areas you use most.
                        </p>

                        <div className="mt-6 grid gap-3">
                            <Link
                                to="/notes/create"
                                className="rounded-xl bg-slate-900 px-4 py-3 text-center font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-300"
                            >
                                Create Note
                            </Link>

                            <Link
                                to="/notes"
                                className="rounded-xl border border-slate-300 px-4 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                View Notes
                            </Link>

                            <Link
                                to="/dashboard"
                                className="rounded-xl border border-slate-300 px-4 py-3 text-center font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                                Go to Dashboard
                            </Link>
                        </div>
                    </aside>
                </div>

                {notesQuery.isLoading && (
                    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="h-5 w-36 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"
                                    >
                                        <div className="h-4 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                                        <div className="mt-4 h-8 w-12 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="h-5 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                            <div className="mt-6 space-y-4">
                                <div className="h-16 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                                <div className="h-16 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                                <div className="h-16 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
                            </div>
                        </div>
                    </section>
                )}

                {notesQuery.isError && (
                    <section className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                        <h2 className="text-lg font-semibold">
                            Unable to load profile summary
                        </h2>
                        <p className="mt-2 text-sm">
                            {getErrorMessage(notesQuery.error)}
                        </p>
                    </section>
                )}

                {!notesQuery.isLoading && !notesQuery.isError && (
                    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        Notes summary
                                    </h2>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        A quick view of your current workspace
                                        balance.
                                    </p>
                                </div>
                            </div>

                            {notes.length === 0 ? (
                                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
                                    <h3 className="text-lg font-semibold">
                                        No notes available yet
                                    </h3>
                                    <p className="mt-2 text-slate-600 dark:text-slate-300">
                                        Create your first note to unlock profile
                                        insights and productivity stats.
                                    </p>
                                    <Link
                                        to="/notes/create"
                                        className="mt-5 inline-flex rounded-lg bg-slate-900 px-4 py-2 font-medium text-white dark:bg-slate-100 dark:text-slate-950"
                                    >
                                        Create Note
                                    </Link>
                                </div>
                            ) : (
                                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Total
                                        </p>
                                        <p className="mt-3 text-3xl font-bold">
                                            {stats.total}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Active
                                        </p>
                                        <p className="mt-3 text-3xl font-bold">
                                            {stats.active}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Draft
                                        </p>
                                        <p className="mt-3 text-3xl font-bold">
                                            {stats.draft}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Archived
                                        </p>
                                        <p className="mt-3 text-3xl font-bold">
                                            {stats.archived}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Pinned
                                        </p>
                                        <p className="mt-3 text-3xl font-bold">
                                            {stats.pinned}
                                        </p>
                                    </article>
                                </div>
                            )}
                        </section>

                        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                            <h2 className="text-xl font-semibold">
                                Productivity
                            </h2>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                Signals based on your real notes activity.
                            </p>

                            {notes.length === 0 ? (
                                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-6 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
                                    Productivity details will appear here once
                                    you have notes in the workspace.
                                </div>
                            ) : (
                                <div className="mt-6 space-y-4">
                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Most recent note
                                        </p>
                                        <p className="mt-2 font-semibold">
                                            {mostRecentNoteDate
                                                ? formatDate(
                                                      new Date(
                                                          mostRecentNoteDate,
                                                      ).toISOString(),
                                                  )
                                                : "Not available"}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Categories used
                                        </p>
                                        <p className="mt-2 font-semibold">
                                            {categoriesUsed}
                                        </p>
                                    </article>

                                    <article className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Tags used
                                        </p>
                                        <p className="mt-2 font-semibold">
                                            {tagsUsed}
                                        </p>
                                    </article>
                                </div>
                            )}
                        </section>
                    </div>
                )}
            </section>
        </main>
    );
}

export default ProfilePage;
