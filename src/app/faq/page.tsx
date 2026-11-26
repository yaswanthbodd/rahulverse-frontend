
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  ChevronDown,
  MessageCircle,
  UserRound,
  Heart,
  Users,
  ShieldCheck,
  FileText,
  ArrowRight,
  HelpCircle,
  X,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

const faqCategories = [
  "All Questions",
  "Account",
  "Posts",
  "Interactions",
  "Community",
  "Safety & Privacy",
];

const faqItems = [
  // ACCOUNT
  {
    category: "Account",
    question: "What is RahulVerse?",
    answer:
      "RahulVerse is a social platform built for cricket fans. It allows users to share their thoughts, create posts, interact with other fans, follow users, and participate in cricket-related conversations.",
  },
  {
    category: "Account",
    question: "How do I create a RahulVerse account?",
    answer:
      "Visit the registration page and complete the required registration information to create your account. Once registered, you can log in and start exploring the platform.",
  },
  {
    category: "Account",
    question: "How do I log in to RahulVerse?",
    answer:
      "Visit the login page and enter your registered login credentials to access your account.",
  },
  {
    category: "Account",
    question: "Can I customize my profile?",
    answer:
      "RahulVerse provides user profiles where you can present yourself to the community. Profile options depend on the features currently available in your account.",
  },

  // POSTS
  {
    category: "Posts",
    question: "How do I create a post?",
    answer:
      "You can create a post from the platform's post creation area. Share your thoughts, cricket opinions, reactions, and supported media with the RahulVerse community.",
  },
  {
    category: "Posts",
    question: "Can I share images and videos?",
    answer:
      "RahulVerse supports media sharing in posts. You can attach supported images or videos when creating a post, subject to the platform's upload requirements.",
  },
  {
    category: "Posts",
    question: "Can I delete my post?",
    answer:
      "You can delete posts that you own when the delete option is available. Deleted posts will no longer be available as active posts on the platform.",
  },

  // INTERACTIONS
  {
    category: "Interactions",
    question: "How do likes work?",
    answer:
      "You can like posts that you enjoy or want to react to. You can also remove your like by interacting with the like control again, where supported.",
  },
  {
    category: "Interactions",
    question: "How can I comment on a post?",
    answer:
      "Open a post and use its comment section to share your thoughts, reply to the discussion, or engage with the author and other fans.",
  },

  // COMMUNITY
  {
    category: "Community",
    question: "How do I follow another user?",
    answer:
      "Visit the user's profile and use the Follow option to connect with their activity. You can unfollow them later if you no longer want to follow their updates.",
  },
  {
    category: "Community",
    question: "What is the Following feed?",
    answer:
      "The Following feed is designed to show posts from users you follow, helping you keep up with the cricket conversations and content from your community.",
  },
  {
    category: "Community",
    question: "What is the For You feed?",
    answer:
      "The For You feed helps you discover posts from across RahulVerse, including content from users you may not currently follow.",
  },
  {
    category: "Community",
    question: "Can I unfollow someone?",
    answer:
      "Yes. You can unfollow users you previously followed. This changes your following relationship and the content available through your Following feed.",
  },

  // SAFETY & PRIVACY
  {
    category: "Safety & Privacy",
    question: "How can I report inappropriate content?",
    answer:
      "If you come across content or behavior that concerns you, visit the Report page and provide the relevant details so the issue can be communicated to the platform.",
  },
  {
    category: "Safety & Privacy",
    question: "Where can I read the Community Guidelines?",
    answer:
      "You can find the Community Guidelines from the platform footer or by visiting the dedicated Community Guidelines page. We encourage everyone to read them and participate respectfully.",
  },
  {
    category: "Safety & Privacy",
    question: "Where can I learn about privacy and cookies?",
    answer:
      "Visit the Privacy Policy and Cookie Policy pages to review the information provided about these topics on RahulVerse.",
  },
];

const categoryIcons: Record<string, typeof HelpCircle> = {
  Account: UserRound,
  Posts: MessageCircle,
  Interactions: Heart,
  Community: Users,
  "Safety & Privacy": ShieldCheck,
};

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const filteredFAQs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqItems.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const groupedFAQs = useMemo(() => {
    return filteredFAQs.reduce<Record<string, typeof faqItems>>(
      (groups, faq) => {
        if (!groups[faq.category]) {
          groups[faq.category] = [];
        }

        groups[faq.category].push(faq);
        return groups;
      },
      {}
    );
  }, [filteredFAQs]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setOpenQuestion(null);
  };

  return (
    <PlatformLayout>
      {/* PAGE HEADER */}
      <PlatformPageHeader
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Find answers to common questions about RahulVerse, your account, posts, interactions, feeds, and community features."
      />

      <PlatformContainer>
        {/* SEARCH */}
        <section className="py-8 sm:py-12">
          <div
            className="rounded-3xl border p-5 sm:p-8"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--border)",
            }}
          >
            <div className="mb-5">
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                Find your answer
              </h2>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Search for a question or browse by topic.
              </p>
            </div>

            <div
              className="flex items-center gap-3 rounded-xl border px-4 py-3"
              style={{
                background: "var(--background)",
                borderColor: "var(--border)",
              }}
            >
              <Search
                size={19}
                style={{ color: "var(--text-muted)" }}
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenQuestion(null);
                }}
                placeholder="Search questions..."
                aria-label="Search frequently asked questions"
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: "var(--text-primary)" }}
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setOpenQuestion(null);
                  }}
                  aria-label="Clear search"
                  className="flex shrink-0 items-center justify-center"
                  style={{ color: "var(--text-muted)" }}
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* CATEGORY FILTER */}
            <div className="mt-5 flex flex-wrap gap-2">
              {faqCategories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className="rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
                    style={{
                      background: isActive
                        ? "var(--accent)"
                        : "var(--background)",
                      borderColor: isActive
                        ? "var(--accent)"
                        : "var(--border)",
                      color: isActive
                        ? "#ffffff"
                        : "var(--text-secondary)",
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ LIST */}
        <section className="pb-14 sm:pb-20">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                {activeCategory === "All Questions"
                  ? "All questions"
                  : activeCategory}
              </h2>

              <p
                className="mt-1 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {filteredFAQs.length}{" "}
                {filteredFAQs.length === 1
                  ? "question"
                  : "questions"}{" "}
                found
              </p>
            </div>
          </div>

          {filteredFAQs.length === 0 ? (
            <div
              className="rounded-2xl border px-5 py-12 text-center"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <Search size={22} />
              </div>

              <h3
                className="mt-4 text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                No questions found
              </h3>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Try a different search term or select another category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Questions");
                  setOpenQuestion(null);
                }}
                className="mt-5 text-sm font-semibold"
                style={{ color: "var(--accent)" }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedFAQs).map(([category, questions]) => {
                const Icon = categoryIcons[category] ?? HelpCircle;

                return (
                  <div key={category}>
                    {/* Category heading when showing all questions */}
                    {activeCategory === "All Questions" && (
                      <div className="mb-4 flex items-center gap-3">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-xl"
                          style={{
                            background: "var(--accent-soft)",
                            color: "var(--accent)",
                          }}
                        >
                          <Icon size={18} />
                        </div>

                        <h3
                          className="text-base font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {category}
                        </h3>
                      </div>
                    )}

                    <div
                      className="overflow-hidden rounded-2xl border"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--surface)",
                      }}
                    >
                      {questions.map((faq) => {
                        const faqIndex = faqItems.indexOf(faq);
                        const isOpen = openQuestion === faqIndex;

                        return (
                          <div
                            key={faq.question}
                            className="border-b last:border-b-0"
                            style={{ borderColor: "var(--border)" }}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenQuestion(
                                  isOpen ? null : faqIndex
                                )
                              }
                              aria-expanded={isOpen}
                              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5"
                            >
                              <span
                                className="text-sm font-medium leading-6 sm:text-base"
                                style={{ color: "var(--text-primary)" }}
                              >
                                {faq.question}
                              </span>

                              <ChevronDown
                                size={18}
                                className="shrink-0 transition-transform duration-200"
                                style={{
                                  color: "var(--text-secondary)",
                                  transform: isOpen
                                    ? "rotate(180deg)"
                                    : "rotate(0deg)",
                                }}
                              />
                            </button>

                            {isOpen && (
                              <div className="px-4 pb-5 sm:px-5">
                                <p
                                  className="text-sm leading-7"
                                  style={{
                                    color: "var(--text-secondary)",
                                  }}
                                >
                                  {faq.answer}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </PlatformContainer>

      {/* QUICK LINKS */}
      <section
        className="border-y"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <PlatformContainer>
          <div className="py-14 sm:py-16">
            <div className="mb-8">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                Helpful resources
              </p>

              <h2
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--text-primary)" }}
              >
                Explore more
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Help Center */}
              <Link
                href="/help"
                className="group rounded-2xl border p-5 transition-colors hover:opacity-90 sm:p-6"
                style={{
                  background: "var(--background)",
                  borderColor: "var(--border)",
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <HelpCircle size={21} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <h3
                  className="mt-4 font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Help Center
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Explore guides and learn how different RahulVerse features work.
                </p>
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className="group rounded-2xl border p-5 transition-colors hover:opacity-90 sm:p-6"
                style={{
                  background: "var(--background)",
                  borderColor: "var(--border)",
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <MessageCircle size={21} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <h3
                  className="mt-4 font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Contact us
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Reach out if you have questions that aren't answered here.
                </p>
              </Link>

              {/* Community Guidelines */}
              <Link
                href="/community-guidelines"
                className="group rounded-2xl border p-5 transition-colors hover:opacity-90 sm:p-6"
                style={{
                  background: "var(--background)",
                  borderColor: "var(--border)",
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <ShieldCheck size={21} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <h3
                  className="mt-4 font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Community Guidelines
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Learn how to keep RahulVerse welcoming and respectful.
                </p>
              </Link>

              {/* Policies */}
              <Link
                href="/privacy"
                className="group rounded-2xl border p-5 transition-colors hover:opacity-90 sm:p-6"
                style={{
                  background: "var(--background)",
                  borderColor: "var(--border)",
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <FileText size={21} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <h3
                  className="mt-4 font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Platform Policies
                </h3>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Read the platform policies and information about privacy.
                </p>
              </Link>
            </div>
          </div>
        </PlatformContainer>
      </section>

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
              Couldn't find your answer?
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              If you still need help, get in touch with us and
              tell us what you're looking for.
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{
                  background: "var(--accent)",
                  textDecoration: "none",
                }}
              >
                Contact Support
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </PlatformContainer>
      </section>
    </PlatformLayout>
  );
}
