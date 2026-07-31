"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";
import type { ApiResponse, Book, BookStatus, Stats } from "@/types";

interface Filters {
  status?: BookStatus | "";
  tag?: string;
  search?: string;
}

export function useBooks(filters: Filters) {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params: Record<string, string> = {};
      if (filters.status) params.status = filters.status;
      if (filters.tag) params.tag = filters.tag;
      if (filters.search) params.search = filters.search;

      const res = await api.get<ApiResponse<{ books: Book[] }>>("/books", { params });
      setBooks(res.data.data.books);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load books");
    } finally {
      setIsLoading(false);
    }
  }, [filters.status, filters.tag, filters.search]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const createBook = async (payload: Partial<Book>) => {
    const res = await api.post<ApiResponse<{ book: Book }>>("/books", payload);
    toast.success("Book added to your collection");
    await fetchBooks();
    return res.data.data.book;
  };

  const updateBook = async (id: string, payload: Partial<Book>) => {
    const res = await api.put<ApiResponse<{ book: Book }>>(`/books/${id}`, payload);
    toast.success("Book updated");
    await fetchBooks();
    return res.data.data.book;
  };

  const deleteBook = async (id: string) => {
    await api.delete(`/books/${id}`);
    toast.success("Book removed");
    setBooks((prev) => prev.filter((b) => b._id !== id));
  };

  return { books, isLoading, error, refetch: fetchBooks, createBook, updateBook, deleteBook };
}

export function useStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get<ApiResponse<Stats>>("/books/stats");
      setStats(res.data.data);
    } catch {
      // silently handled via empty state
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, isLoading, refetch: fetchStats };
}
