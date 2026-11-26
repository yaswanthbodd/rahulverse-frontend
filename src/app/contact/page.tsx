
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MessageCircle,
  HelpCircle,
  ShieldAlert,
  Users,
  ArrowRight,
  Send,
  Heart,
  Trophy,
  CheckCircle2,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");

  const contactTopics = [
    {
      icon: HelpCircle,
      title: "Account & Profile",
      description: "Need help with your account, login, or profile?",
      href: "/help",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: MessageCircle,
      title: "Posts & Interactions",
      description: "Questions about posts, likes, comments, or your feed?",
      href: "/faq",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      icon: ShieldAlert,
      title: "Safety & Reporting",
      description: "Report inappropriate content or a community concern.",
      href: "/report",
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
    {
      icon: Users,
      title: "Community",
      description: "Learn how to connect with KL Rahul fans and cricket lovers.",
      href: "/community-guidelines",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
  ];

  const resources = [
    {
      title: "Help Center",
      description: "Find help for common RahulVerse features.",
      href: "/help",
    },
    {
      title: "Frequently Asked Questions",
      description: "Get answers to frequently asked questions.",
      href: "/faq",
    },
    {
      title: "Community Guidelines",
      description: "Help keep our fan community respectful.",
      href: "/community-guidelines",
    },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setNotice(
      "Your contact form is ready, but messaging is not connected yet. Your message has not been sent."
 
    );
  };

  return (
    <PlatformLayout>
      <PlatformPageHeader
        title="Contact RahulVerse"
        description="We're building a community for KL Rahul fans and cricket lovers. Have a question, suggestion, or feedback? We'd love to hear from you."
        eyebrow="We're Here for the Fans"
      />

      <PlatformContainer size="lg" className="py-10 sm:py-14">
        <div className="space-y-10">

          {/* Community Welcome */}
          <section
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
            <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-red-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">
                <Heart className="h-8 w-8 text-orange-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  A Universe Built for KL Rahul Fans ❤️
                </h2>
                <p
                  className="mt-2 max-w-2xl text-sm leading-7 sm:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  RahulVerse is where KL Rahul fans come together to share their
                  passion, celebrate cricket, discuss matches, express opinions,
                  and connect with fellow fans. Your feedback helps us make this
                  community better.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Topics */}
          <section>
            <div className="mb-5">
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                How can we help?
              </h2>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Choose the topic that best matches your question.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactTopics.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group rounded-2xl border p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg}`}
                      >
                        <Icon className={`h-6 w-6 ${item.color}`} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3
                          className="font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.title}
                        </h3>

                        <p
                          className="mt-1 text-sm leading-6"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.description}
                        </p>

                        <span
                          className={`mt-3 inline-flex items-center gap-1 text-sm font-medium ${item.color}`}
                        >
                          Get help
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Contact Form */}
          <section
            className="rounded-3xl border p-5 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                <Mail className="h-6 w-6 text-orange-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Send us a message
                </h2>
                <p
                  className="mt-1 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Share your questions, suggestions, or feedback about RahulVerse.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                    style={{
                      background: "var(--background)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                    style={{
                      background: "var(--background)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="">Select a topic</option>
                  <option value="account">Account & Profile</option>
                  <option value="posts">Posts & Interactions</option>
                  <option value="community">Community</option>
                  <option value="feedback">Feedback & Suggestions</option>
                  <option value="technical">Technical Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  required
                  rows={6}
                  className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                <Send className="h-4 w-4" />
                Submit Message
              </button>

              {notice && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <p className="text-sm leading-6 text-amber-600 dark:text-amber-400">
                    {notice}
                  </p>
                </div>
              )}
            </form>
          </section>

          {/* Helpful Resources */}
          <section>
            <div className="mb-5">
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                Helpful Resources
              </h2>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                You might find your answer here without waiting.
              </p>
            </div>

            <div className="space-y-3">
              {resources.map((resource) => (
                <Link
                  key={resource.title}
                  href={resource.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl border p-4 transition hover:border-orange-500/50"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div>
                    <h3
                      className="font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {resource.title}
                    </h3>
                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {resource.description}
                    </p>
                  </div>

                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-orange-500 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </div>
          </section>

          {/* Cricket Fan Footer Banner */}
          <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Trophy className="h-8 w-8 shrink-0" />
                <div>
                  <h2 className="text-xl font-bold">
                    One Rahul. Millions of Fans. One Universe.
                  </h2>
                  <p className="mt-1 text-sm text-white/90">
                    Celebrate KL Rahul and connect with cricket fans on RahulVerse.
                  </p>
                </div>
              </div>

              <Link
                href="/community-guidelines"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-orange-600 transition hover:bg-white/90"
              >
                Community Guidelines
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

        </div>
      </PlatformContainer>
    </PlatformLayout>
  );
}
