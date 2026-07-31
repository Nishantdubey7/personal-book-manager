"use client";

import { Search, X } from "lucide-react";
import { BookStatus } from "@/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: BookStatus | "";
  onStatusChange: (value: BookStatus | "") => void;
  tag: string;
  onTagChange: (value: string) => void;
  availableTags: string[];
}

export function FilterBar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  tag,
  onTagChange,
  availableTags,
}: FilterBarProps) {
  const hasActiveFilters = status !== "" || tag !== "" || search !== "";

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title, author, or tag..."
          className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus-ring focus-visible:border-primary"
          aria-label="Search books"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => onStatusChange("")}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
            status === ""
              ? "border-primary bg-primary/10 text-primary"
              : "border-border text-muted-foreground hover:bg-muted"
          )}
        >
          All statuses
        </button>
        {Object.entries(STATUS_CONFIG).map(([value, config]) => (
          <button
            key={value}
            onClick={() => onStatusChange(status === value ? "" : (value as BookStatus))}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              status === value
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:bg-muted"
            )}
          >
            {config.emoji} {config.label}
          </button>
        ))}

        {availableTags.length > 0 && (
          <select
            value={tag}
            onChange={(e) => onTagChange(e.target.value)}
            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground focus-ring"
            aria-label="Filter by tag"
          >
            <option value="">All tags</option>
            {availableTags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button
            onClick={() => {
              onSearchChange("");
              onStatusChange("");
              onTagChange("");
            }}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-danger"
          >
            <X className="h-3 w-3" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
