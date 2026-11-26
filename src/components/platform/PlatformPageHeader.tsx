"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface PlatformPageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

export default function PlatformPageHeader({
  title,
  description,
  eyebrow,
  backHref,
  backLabel = "Back",
  className = "",
}: PlatformPageHeaderProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`relative border-b ${className}`}
      style={{
        borderColor: "var(--border)",
        background: isDark
          ? "linear-gradient(to bottom, rgba(225,29,72,0.06), transparent)"
          : "linear-gradient(to bottom, rgba(225,29,72,0.04), transparent)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Back Link */}
        {backHref && (
          <Link
            href={backHref}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
            style={{
              color: "var(--text-secondary)",
              textDecoration: "none",
            }}
          >
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
        )}

        {/* Eyebrow */}
        {eyebrow && (
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--accent)" }}
            />

            <span
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: "var(--accent)" }}
            >
              {eyebrow}
            </span>
          </div>
        )}

        {/* Title */}
        <h1
          className="max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          style={{
            color: "var(--text-primary)",
            lineHeight: 1.15,
          }}
        >
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p
            className="mt-4 max-w-2xl text-base leading-7 sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}