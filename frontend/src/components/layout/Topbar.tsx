"use client";

import { Menu, Plus } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";

interface TopbarProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu: () => void;
  onAddBook?: () => void;
}

export function Topbar({ title, subtitle, onOpenMobileMenu, onAddBook }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/80 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
      <button
        onClick={onOpenMobileMenu}
        className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {title}
        </h1>
        {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <ThemeToggle />
      {onAddBook && (
        <Button onClick={onAddBook} size="md" className="hidden sm:inline-flex">
          <Plus className="h-4 w-4" />
          Add Book
        </Button>
      )}
      {onAddBook && (
        <Button onClick={onAddBook} size="icon" className="sm:hidden" aria-label="Add book">
          <Plus className="h-4 w-4" />
        </Button>
      )}
    </header>
  );
}
