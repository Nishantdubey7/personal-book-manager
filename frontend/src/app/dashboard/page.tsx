"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookMarked, BookOpen, CheckCircle2, Library } from "lucide-react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatCardSkeleton } from "@/components/ui/Skeleton";
import { BooksGrid } from "@/components/books/BooksGrid";
import { BookFormModal } from "@/components/books/BookFormModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useBooks, useStats } from "@/hooks/useBooks";
import type { Book, BookStatus } from "@/types";
import type { BookFormData } from "@/lib/validation";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const { stats, isLoading: statsLoading, refetch: refetchStats } = useStats();
  const { books, isLoading: booksLoading, createBook, updateBook, deleteBook } = useBooks({});

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const recentBooks = books.slice(0, 8);

  const handleAddBook = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: BookFormData) => {
    const payload = {
      ...data,
      tags: data.tags
        ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };
    try {
      if (editingBook) {
        await updateBook(editingBook._id, payload as any);
      } else {
        await createBook(payload as any);
      }
      await refetchStats();
      setIsFormOpen(false);
      setEditingBook(null);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  const handleStatusChange = async (book: Book, newStatus: BookStatus) => {
    try {
      await updateBook(book._id, { status: newStatus });
      await refetchStats();
    } catch {
      toast.error("Could not update status");
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;
    setIsDeleting(true);
    try {
      await deleteBook(deletingBook._id);
      await refetchStats();
      setDeletingBook(null);
    } catch {
      toast.error("Could not delete book");
    } finally {
      setIsDeleting(false);
    }
  };

  const firstName = user?.name?.split(" ")[0];

  return (
    <AppShell
      title={firstName ? `Welcome back, ${firstName}` : "Dashboard"}
      subtitle="Here's a quiet look at your reading life."
      onAddBook={handleAddBook}
    >
      <div className="space-y-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statsLoading || !stats ? (
            Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
          ) : (
            <>
              <StatCard
                label="Total Books"
                value={stats.total}
                icon={Library}
                accent="bg-primary/10 text-primary"
                delay={0}
              />
              <StatCard
                label="Want to Read"
                value={stats.wantToRead}
                icon={BookMarked}
                accent="bg-amber-500/10 text-amber-600 dark:text-amber-400"
                delay={0.05}
              />
              <StatCard
                label="Reading"
                value={stats.reading}
                icon={BookOpen}
                accent="bg-blue-500/10 text-blue-600 dark:text-blue-400"
                delay={0.1}
              />
              <StatCard
                label="Completed"
                value={stats.completed}
                icon={CheckCircle2}
                accent="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                delay={0.15}
              />
            </>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">Recent additions</h2>
            {books.length > 8 && (
              <Link href="/books" className="text-sm font-medium text-primary hover:underline">
                View all
              </Link>
            )}
          </div>

          <BooksGrid
            books={recentBooks}
            isLoading={booksLoading}
            hasFilters={false}
            onEdit={(book) => {
              setEditingBook(book);
              setIsFormOpen(true);
            }}
            onDelete={setDeletingBook}
            onStatusChange={handleStatusChange}
            onAddBook={handleAddBook}
          />
        </motion.div>
      </div>

      <BookFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingBook(null);
        }}
        onSubmit={handleFormSubmit}
        initialBook={editingBook}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingBook)}
        onClose={() => setDeletingBook(null)}
        onConfirm={handleConfirmDelete}
        title="Delete this book?"
        description={`"${deletingBook?.title}" will be permanently removed from your collection. This cannot be undone.`}
        isLoading={isDeleting}
      />
    </AppShell>
  );
}
