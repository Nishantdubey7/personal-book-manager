"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { Book, BookStatus } from "@/types";
import { BookCard } from "./BookCard";
import { BookCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";

interface BooksGridProps {
  books: Book[];
  isLoading: boolean;
  hasFilters: boolean;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
  onStatusChange: (book: Book, status: BookStatus) => void;
  onAddBook: () => void;
}

export function BooksGrid({
  books,
  isLoading,
  hasFilters,
  onEdit,
  onDelete,
  onStatusChange,
  onAddBook,
}: BooksGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <EmptyState
        icon={<BookOpen className="h-7 w-7" />}
        title={hasFilters ? "No books match your filters" : "Your shelf is empty"}
        description={
          hasFilters
            ? "Try adjusting your search or filters to find what you're looking for."
            : "Start building your personal library by adding the first book you're reading or want to read."
        }
        action={
          !hasFilters && (
            <Button onClick={onAddBook}>Add your first book</Button>
          )
        }
      />
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <AnimatePresence mode="popLayout">
        {books.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
