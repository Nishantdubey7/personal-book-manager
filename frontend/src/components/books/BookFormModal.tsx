"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { bookSchema, type BookFormData } from "@/lib/validation";
import { STATUS_CONFIG, COVER_COLORS } from "@/lib/constants";
import { Book } from "@/types";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BookFormData) => Promise<void>;
  initialBook?: Book | null;
}

export function BookFormModal({ isOpen, onClose, onSubmit, initialBook }: BookFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: "",
      author: "",
      tags: "",
      status: "want_to_read",
      notes: "",
      rating: 0,
      coverColor: COVER_COLORS[0],
    },
  });

  const selectedColor = watch("coverColor");
  const selectedRating = watch("rating") ?? 0;

  useEffect(() => {
    if (isOpen) {
      reset({
        title: initialBook?.title || "",
        author: initialBook?.author || "",
        tags: initialBook?.tags.join(", ") || "",
        status: initialBook?.status || "want_to_read",
        notes: initialBook?.notes || "",
        rating: initialBook?.rating || 0,
        coverColor: initialBook?.coverColor || COVER_COLORS[0],
      });
    }
  }, [isOpen, initialBook, reset]);

  const handleFormSubmit = async (data: BookFormData) => {
    await onSubmit(data);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialBook ? "Edit book" : "Add a new book"}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4" noValidate>
        <Input label="Title" placeholder="The Midnight Library" error={errors.title?.message} {...register("title")} />
        <Input label="Author" placeholder="Matt Haig" error={errors.author?.message} {...register("author")} />

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Status</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(STATUS_CONFIG).map(([value, config]) => (
              <label key={value}>
                <input
                  type="radio"
                  value={value}
                  className="peer sr-only"
                  {...register("status")}
                />
                <div
                  className={cn(
                    "cursor-pointer rounded-xl border border-border px-2 py-2.5 text-center text-xs font-medium text-muted-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary"
                  )}
                >
                  <div className="mb-0.5">{config.emoji}</div>
                  {config.label}
                </div>
              </label>
            ))}
          </div>
        </div>

        <Input
          label="Tags"
          placeholder="fiction, favorites, philosophy"
          helperText="Comma separated"
          error={errors.tags?.message}
          {...register("tags")}
        />

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Your rating</label>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
              const value = i + 1;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setValue("rating", value === selectedRating ? 0 : value)}
                  aria-label={`Rate ${value} stars`}
                  className="rounded-md p-0.5 focus-ring"
                >
                  <Star
                    className={cn(
                      "h-6 w-6 transition-colors",
                      value <= selectedRating ? "fill-amber-400 text-amber-400" : "text-border"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground">Cover color</label>
          <div className="flex flex-wrap gap-2">
            {COVER_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setValue("coverColor", color)}
                aria-label={`Select color ${color}`}
                className={cn(
                  "h-7 w-7 rounded-full ring-offset-2 ring-offset-card transition-transform hover:scale-110",
                  selectedColor === color && "ring-2 ring-primary"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <Textarea
          label="Notes"
          placeholder="Your thoughts, quotes, or reminders..."
          error={errors.notes?.message}
          {...register("notes")}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialBook ? "Save changes" : "Add book"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
