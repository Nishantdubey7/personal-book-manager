"use client";

import { motion } from "framer-motion";
import { Pencil, Trash2, Star } from "lucide-react";
import { Book, BookStatus } from "@/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  onStatusChange: (book: Book, status: BookStatus) => void;
}

export function BookCard({ book, onEdit, onDelete, onStatusChange }: BookCardProps) {
  const statusConfig = STATUS_CONFIG[book.status];
  const initials = book.title.slice(0, 2).toUpperCase();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col rounded-2xl border border-border bg-card p-5 shadow-premium transition-shadow hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white"
          style={{ backgroundColor: book.coverColor || "#6366f1" }}
        >
          {initials}
        </div>
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            onClick={() => onEdit(book)}
            aria-label={`Edit ${book.title}`}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-ring"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onDelete(book)}
            aria-label={`Delete ${book.title}`}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-danger/10 hover:text-danger focus-ring"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <h3 className="mt-4 line-clamp-2 text-sm font-semibold leading-snug text-foreground">
        {book.title}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>

      {book.rating > 0 && (
        <div className="mt-2 flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-3.5 w-3.5",
                i < book.rating ? "fill-amber-400 text-amber-400" : "text-border"
              )}
            />
          ))}
        </div>
      )}

      {book.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {book.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
          {book.tags.length > 3 && (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              +{book.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="mt-auto pt-4">
        <select
          value={book.status}
          onChange={(e) => onStatusChange(book, e.target.value as BookStatus)}
          className={cn(
            "w-full cursor-pointer rounded-lg border-0 py-1.5 pl-2.5 pr-8 text-xs font-medium focus-ring",
            statusConfig.bg,
            statusConfig.color
          )}
          aria-label={`Change status for ${book.title}`}
        >
          {Object.entries(STATUS_CONFIG).map(([value, config]) => (
            <option key={value} value={value}>
              {config.emoji} {config.label}
            </option>
          ))}
        </select>
      </div>
    </motion.div>
  );
}
