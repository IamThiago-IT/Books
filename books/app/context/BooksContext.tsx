"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import type { Book } from "../types";

interface BooksContextType {
  books: Book[];
  addBook: (book: Omit<Book, "id" | "createdAt" | "updatedAt">) => Book;
  updateBook: (id: string, data: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  getBook: (id: string) => Book | undefined;
}

const BooksContext = createContext<BooksContextType | null>(null);

const STORAGE_KEY = "editora-books";

const COVER_COLORS = [
  "#8B5CF6", "#EC4899", "#F59E0B", "#10B981",
  "#3B82F6", "#EF4444", "#6366F1", "#14B8A6",
];

function getRandomColor() {
  return COVER_COLORS[Math.floor(Math.random() * COVER_COLORS.length)];
}

function loadBooks(): Book[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }
  return [];
}

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>(loadBooks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const addBook = useCallback((data: Omit<Book, "id" | "createdAt" | "updatedAt">) => {
    const now = new Date().toISOString();
    const newBook: Book = {
      ...data,
      id: crypto.randomUUID(),
      coverColor: data.coverColor || getRandomColor(),
      createdAt: now,
      updatedAt: now,
    };
    setBooks((prev) => [newBook, ...prev]);
    return newBook;
  }, []);

  const updateBook = useCallback((id: string, data: Partial<Book>) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, ...data, updatedAt: new Date().toISOString() } : b
      )
    );
  }, []);

  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const getBook = useCallback(
    (id: string) => books.find((b) => b.id === id),
    [books]
  );

  return (
    <BooksContext.Provider value={{ books, addBook, updateBook, deleteBook, getBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error("useBooks must be used within BooksProvider");
  return ctx;
}
