import type { BookStatus } from "@/types";

export const STATUS_CONFIG: Record<
  BookStatus,
  { label: string; emoji: string; color: string; bg: string }
> = {
  want_to_read: {
    label: "Want to Read",
    emoji: "📖",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  reading: {
    label: "Reading",
    emoji: "📘",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  completed: {
    label: "Completed",
    emoji: "✅",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
};

export const COVER_COLORS = [
  "#6366f1",
  "#ec4899",
  "#14b8a6",
  "#f59e0b",
  "#8b5cf6",
  "#ef4444",
  "#0ea5e9",
  "#22c55e",
];
