
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";

import { useTheme } from "@/components/providers/ThemeProvider";
import PlatformContainer from "@/components/platform/PlatformContainer";

interface PlatformLayoutProps {
  children: React.ReactNode;
}

const navigationLinks = [
  { label: "About", href: "/about" },
  { label: "Help Center", href: "/help" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Help Center", href: "/help" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Report", href: "/report" },
  { label: "Community Guidelines", href: "/community-guidelines" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

export default function PlatformLayout({
  children,
}: PlatformLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent hydration mismatch from dynamic year rendering
  const [currentYear, setCurrentYear] = useState("2026");

  useEffect(() => {
    setCurrentYear(String(new Date().getFullYear()));
  }, []);

  const background = isDark ? "#09090b" : "#ffffff";
  const surface = isDark ? "#111114" : "#f8f8fa";
  const border = isDark ? "#27272a" : "#e5e7eb";
  const textPrimary = isDark ? "#f4f4f5" : "#18181b";
  const textSecondary = isDark ? "#a1a1aa" : "#71717a";
  const accent = "#e11d48";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background,
        color: textPrimary,
        transition: "background-color 200ms, color 200ms",
      }}
    >
      {/* HEADER */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{
          borderColor: border,
          background: isDark
            ? "rgba(9, 9, 11, 0.92)"
            : "rgba(255, 255, 255, 0.92)",
        }}
      >
        <PlatformContainer>
          <div className="flex h-16 items-center justify-between">
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-2.5 no-underline"
              style={{ color: textPrimary }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl font-bold text-white"
                style={{ background: accent }}
              >
                R
              </div>

              <span className="text-lg font-bold tracking-tight">
                RahulVerse
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 md:flex">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium transition-colors hover:opacity-100"
                  style={{
                    color: textSecondary,
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                style={{
                  borderColor: border,
                  background: surface,
                  color: textPrimary,
                }}
              >
                {isDark ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
                style={{
                  borderColor: border,
                  background: surface,
                  color: textPrimary,
                }}
              >
                {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav
              className="flex flex-col gap-1 pb-4 md:hidden"
              style={{ borderTop: `1px solid ${border}` }}
            >
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium"
                  style={{
                    color: textPrimary,
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </PlatformContainer>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {children}
      </main>

      {/* FOOTER */}
      <footer
        className="mt-auto border-t"
        style={{
          borderColor: border,
          background: surface,
        }}
      >
        <PlatformContainer>
          <div className="py-10 sm:py-12">
            {/* Footer Top */}
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-sm">
                <Link
                  href="/"
                  className="mb-3 inline-flex items-center gap-2.5"
                  style={{
                    color: textPrimary,
                    textDecoration: "none",
                  }}
                >
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg font-bold text-white"
                    style={{ background: accent }}
                  >
                    R
                  </div>

                  <span className="font-bold">RahulVerse</span>
                </Link>

                <p
                  className="text-sm leading-6"
                  style={{ color: textSecondary }}
                >
                  A community built for cricket fans. Share your
                  passion, express your opinions, and connect with
                  fans who live and breathe the game.
                </p>
              </div>

              {/* Footer Navigation */}
              <div className="max-w-xl">
                <p
                  className="mb-4 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: textSecondary }}
                >
                  Platform
                </p>

                <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
                  {footerLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-center gap-1 text-sm transition-colors"
                      style={{
                        color: textSecondary,
                        textDecoration: "none",
                      }}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Bottom */}
            <div
              className="mt-8 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: border }}
            >
              <p
                className="text-xs"
                style={{ color: textSecondary }}
              >
                © {currentYear} RahulVerse. All rights reserved.
              </p>

              <p
                className="text-xs"
                style={{ color: textSecondary }}
              >
                Made for KLR fans ❤️
              </p>
            </div>
          </div>
        </PlatformContainer>
      </footer>
    </div>
  );
}
