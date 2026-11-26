
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  MessageCircle,
  Heart,
  Users,
  ShieldCheck,
  UserRound,
  FileText,
  HelpCircle,
  Send,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

const helpCategories = [
  {
    icon: UserRound,
    title: "Account & Profile",
    description:
      "Learn about your account, profile information, username, and how to manage your RahulVerse presence.",
    links: [
      "Creating your account",
      "Managing your profile",
      "Updating profile information",
      "Account access",
    ],
  },
  {
    icon: MessageCircle,
    title: "Posts & Conversations",
    description:
      "Learn how to create posts, share content, and participate in cricket discussions.",
    links: [
      "Creating a post",
      "Sharing images and videos",
      "Commenting on posts",
      "Deleting your posts",
    ],
  },
  {
    icon: Heart,
    title: "Likes & Interactions",
    description:
      "Explore how to engage with content and interact with other members of the community.",
    links: [
      "Liking a post",
      "Removing a like",
      "Commenting",
      "Engaging with the community",
    ],
  },
  {
    icon: Users,
    title: "Following & Community",
    description:
      "Connect with other cricket fans and customize the conversations you see in your feed.",
    links: [
      "Following users",
      "Unfollowing users",
      "Following feed",
      "Discovering other fans",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Safety & Reporting",
    description:
      "Understand how to maintain a respectful environment and report content or behavior that concerns you.",
    links: [
      "Community Guidelines",
      "Reporting content",
      "Reporting users",
      "Respectful conversations",
    ],
  },
  {
    icon: FileText,
    title: "Privacy & Policies",
    description:
      "Find the platform policies that explain the terms and information relating to RahulVerse.",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Community Guidelines",
    ],
  },
];

const quickLinks = [
  {
    icon: HelpCircle,
    title: "Frequently Asked Questions",
    description:
      "Find quick answers to common questions about RahulVerse.",
    href: "/faq",
    label: "Browse FAQs",
  },
  {
    icon: Send,
    title: "Contact Support",
    description:
      "Can't find what you're looking for? Reach out through our contact page.",
    href: "/contact",
    label: "Contact us",
  },
  {
    icon: ShieldCheck,
    title: "Report a Problem",
    description:
      "Report an issue, inappropriate content, or something that needs our attention.",
    href: "/report",
    label: "Submit a report",
  },
];

export default function HelpPage() {
  return (
    <PlatformLayout>
      {/* PAGE HEADER */}
      <PlatformPageHeader
        eyebrow="Help Center"
        title="How can we help you?"
        description="Find guidance, learn how to use RahulVerse, and get help with your account, posts, interactions, and community experience."
      />

      {/* INTRO */}
      <PlatformContainer>
        <section className="py-10 sm:py-14">
          <div
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <BookOpen size={23} />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Welcome to the RahulVerse Help Center
                </h2>

                <p
                  className="mt-3 text-sm leading-7 sm:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  RahulVerse is a community where cricket fans can
                  share opinions, create posts, connect with others,
                  and participate in conversations about the game.
                  Explore the topics below to find the information
                  you need and make the most of your experience.
                </p>
              </div>
            </div>
          </div>
        </section>
      </PlatformContainer>

      {/* HELP CATEGORIES */}
      <PlatformContainer>
        <section className="pb-14 sm:pb-20">
          <div className="mb-8">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              Browse help topics
            </p>

            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              Explore the help guides
            </h2>

            <p
              className="mt-4 max-w-2xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Browse our help topics to learn about different
              features and understand how to use the platform.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {helpCategories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rounded-2xl border p-5 sm:p-6"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <h3
                    className="text-lg font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {category.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {category.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {category.links.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--accent)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </PlatformContainer>

      {/* QUICK HELP */}
      <section
        className="border-y"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <PlatformContainer>
          <div className="py-14 sm:py-20">
            <div className="mb-8">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                Need more help?
              </p>

              <h2
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--text-primary)" }}
              >
                Find the right support
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.href}
                    className="flex flex-col rounded-2xl border p-5 sm:p-6"
                    style={{
                      background: "var(--background)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div
                      className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={21} />
                    </div>

                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>

                    <p
                      className="mt-2 flex-1 text-sm leading-6"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                      style={{
                        color: "var(--accent)",
                        textDecoration: "none",
                      }}
                    >
                      {item.label}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </PlatformContainer>
      </section>

      {/* COMMUNITY SUPPORT */}
      <PlatformContainer>
        <section className="py-14 sm:py-20">
          <div
            className="flex flex-col gap-5 rounded-2xl border p-6 sm:p-8 md:flex-row md:items-center"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <Users size={23} />
            </div>

            <div className="flex-1">
              <h3
                className="text-xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Make RahulVerse a better community
              </h3>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                Cricket discussions are better when everyone feels
                welcome. Help us build a positive community by
                following our guidelines and respecting fellow fans.
              </p>
            </div>

            <Link
              href="/community-guidelines"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold"
              style={{
                color: "var(--accent)",
                textDecoration: "none",
              }}
            >
              Community Guidelines
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </PlatformContainer>

      {/* FINAL CTA */}
      <section
        style={{
          background:
            "linear-gradient(135deg, rgba(225,29,72,0.10), rgba(225,29,72,0.02))",
        }}
      >
        <PlatformContainer>
          <div className="py-14 text-center sm:py-16">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              Still have questions?
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              We're here to help you. Visit our FAQ or get in
              touch if you need assistance with RahulVerse.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                  textDecoration: "none",
                }}
              >
                Browse FAQs
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{
                  background: "var(--accent)",
                  textDecoration: "none",
                }}
              >
                Contact us
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </PlatformContainer>
      </section>
    </PlatformLayout>
  );
}
