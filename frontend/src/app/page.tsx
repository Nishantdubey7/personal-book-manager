"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, LayoutDashboard, Tags, ShieldCheck, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "A dashboard that speaks gently",
    description: "See your total collection, reading progress, and habits at a glance — no clutter, just clarity.",
  },
  {
    icon: Tags,
    title: "Organize your way",
    description: "Tag books, filter by status, and search your shelf in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    description: "Secure JWT authentication keeps your personal library yours alone.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">Shelf</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground shadow-premium hover:opacity-90"
          >
            Get started
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-16 text-center sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
            A quiet place for your reading life
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Your personal book manager, made just for you
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Log your books, reflect on your habits, and rediscover your favorite authors —
            intuitive, elegant, and quietly powerful.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground shadow-premium hover:opacity-90"
            >
              Start your library
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center rounded-xl border border-border px-6 text-sm font-medium text-foreground hover:bg-muted"
            >
              I already have an account
            </Link>
          </div>
        </motion.div>

        <div className="mx-auto mt-24 grid max-w-4xl gap-6 sm:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 text-left shadow-premium"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        Built with care — details matter.
      </footer>
    </div>
  );
}
