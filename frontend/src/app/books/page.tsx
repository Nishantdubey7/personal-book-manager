"use client";

import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { AppShell } from "@/components/layout/AppShell";
import { FilterBar } from "@/components/books/FilterBar";
import { BooksGrid } from "@/components/books/BooksGrid";
import { BookFormModal } from "@/components/books/BookFormModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useBooks } from "@/hooks/useBooks";
import type { Book, BookStatus } from "@/types";
import type { BookFormData } from "@/lib/validation";

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<BookStatus | "">("");
  const [tag, setTag] = useState("");

  const { books, isLoading, createBook, updateBook, deleteBook } = useBooks({
    search,
    status,
    tag,
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    books.forEach((b) => b.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [books]);

  const handleAddBook = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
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
      setIsFormOpen(false);
      setEditingBook(null);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  const handleStatusChange = async (book: Book, newStatus: BookStatus) => {
    try {
      await updateBook(book._id, { status: newStatus });
    } catch {
      toast.error("Could not update status");
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;
    setIsDeleting(true);
    try {
      await deleteBook(deletingBook._id);
      setDeletingBook(null);
    } catch {
      toast.error("Could not delete book");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AppShell
      title="My Library"
      subtitle={`${books.length} book${books.length === 1 ? "" : "s"} in your collection`}
      onAddBook={handleAddBook}
    >
      <div className="space-y-6">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          tag={tag}
          onTagChange={setTag}
          availableTags={availableTags}
        />

        <BooksGrid
          books={books}
          isLoading={isLoading}
          hasFilters={Boolean(search || status || tag)}
          onEdit={handleEditBook}
          onDelete={setDeletingBook}
          onStatusChange={handleStatusChange}
          onAddBook={handleAddBook}
        />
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
