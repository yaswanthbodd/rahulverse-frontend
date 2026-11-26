
"use client";

import Link from "next/link";
import {
  Scale,
  UserRound,
  ShieldCheck,
  Heart,
  MessageCircle,
  FileText,
  AlertTriangle,
  Flag,
  Globe,
  RefreshCw,
  ArrowRight,
  Trophy,
  Info,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

const sections = [
  {
    number: "01",
    title: "Welcome to RahulVerse",
    icon: Heart,
    content: [
      "Welcome to RahulVerse — a community built for KL Rahul fans and cricket lovers to connect, share their passion, discuss cricket, and celebrate the game together.",
      "By accessing or using RahulVerse, you agree to follow these Terms of Service. If you do not agree with these terms, please do not use the platform.",
    ],
  },
  {
    number: "02",
    title: "Eligibility and Account Registration",
    icon: UserRound,
    content: [
      "You are responsible for providing accurate information when creating your account and keeping your account details updated.",
      "You must use your account honestly and must not impersonate another person, create accounts for deceptive purposes, or misrepresent your identity.",
      "You are responsible for activity conducted through your account and for keeping your login credentials secure.",
    ],
  },
  {
    number: "03",
    title: "Your Content and Ownership",
    icon: FileText,
    content: [
      "You retain responsibility for the content you create and share on RahulVerse, including posts, comments, images, videos, and other materials.",
      "By posting content, you allow RahulVerse to display, store, and process that content as necessary to operate and provide the platform's features.",
      "You should only upload content that you have permission to use. Do not post copyrighted, private, misleading, or unlawful material without appropriate authorization.",
    ],
  },
  {
    number: "04",
    title: "Platform Features and Interactions",
    icon: MessageCircle,
    content: [
      "RahulVerse may provide features such as posts, media sharing, likes, comments, following, and personalized or community feeds.",
      "You agree to use these features responsibly and to respect other users' opinions, privacy, and experience.",
      "Interactions should contribute to a positive community, whether you are celebrating KL Rahul, discussing a match, sharing cricket analysis, or engaging in friendly fan rivalry.",
    ],
  },
  {
    number: "05",
    title: "Healthy Rivalry and Community Conduct",
    icon: Trophy,
    content: [
      "Cricket rivalries and passionate opinions are welcome. Disagreement about players, teams, matches, selections, and performances is part of cricket culture.",
      "However, rivalry should never become harassment, threats, hateful conduct, or personal attacks against other members.",
      "Treat fellow fans respectfully, even when their opinions differ from yours. Criticism of cricket performances is acceptable; targeting people with abuse is not.",
    ],
  },
  {
    number: "06",
    title: "Prohibited Activities",
    icon: AlertTriangle,
    content: [
      "You agree not to use RahulVerse to:",
      "• Harass, threaten, bully, or abuse other users.",
      "• Post hateful, discriminatory, or harmful content.",
      "• Impersonate players, public figures, users, or official organizations.",
      "• Share private information about another person without permission.",
      "• Publish spam, scams, misleading content, or malicious links.",
      "• Attempt unauthorized access to accounts, systems, or platform functionality.",
      "• Exploit bugs or interfere with the normal operation of RahulVerse.",
      "• Abuse reporting, moderation, or community features.",
      "• Post content that violates applicable laws or the rights of others.",
    ],
  },
  {
    number: "07",
    title: "Reports and Moderation",
    icon: Flag,
    content: [
      "Users may report content or behavior that they believe violates our community rules or these Terms of Service.",
      "Reports may be reviewed to help maintain a safe and respectful environment. RahulVerse may take appropriate action regarding content or accounts that violate applicable rules.",
      "Reporting tools should be used honestly and responsibly. False, malicious, or abusive reports can undermine community safety.",
    ],
  },
  {
    number: "08",
    title: "Platform Availability",
    icon: Globe,
    content: [
      "RahulVerse is provided as an evolving platform. Features, functionality, and services may change, be temporarily unavailable, or be modified as the platform develops.",
      "We do not guarantee uninterrupted availability, error-free operation, or permanent availability of any particular feature or content.",
      "Please maintain copies of important content you may wish to keep.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Services and Links",
    icon: Globe,
    content: [
      "RahulVerse may include links to third-party websites, services, or resources.",
      "These third-party services are not controlled by RahulVerse. Your use of them may be governed by their own terms and privacy policies.",
      "We are not responsible for the content, availability, or practices of third-party websites.",
    ],
  },
  {
    number: "10",
    title: "Account Restrictions and Platform Safety",
    icon: ShieldCheck,
    content: [
      "To protect the community, RahulVerse may review reported content or activity and take reasonable action when necessary to address violations, safety concerns, abuse, or misuse of the platform.",
      "Actions may include restricting content or certain account features, where supported by the platform.",
      "Our goal is to support a welcoming environment for KL Rahul fans and cricket lovers while protecting the community from harmful behavior.",
    ],
  },
  {
    number: "11",
    title: "Changes to These Terms",
    icon: RefreshCw,
    content: [
      "These Terms of Service may be updated as RahulVerse evolves, introduces new features, or adjusts community policies.",
      "When changes are made, the updated version will be published on this page with a revised update date.",
      "Your continued use of RahulVerse after updated terms are published indicates your acceptance of the revised terms, subject to applicable law.",
    ],
  },
  {
    number: "12",
    title: "Contact Us",
    icon: MessageCircle,
    content: [
      "If you have questions, concerns, or need clarification about these Terms of Service, please visit our Contact page.",
      "We encourage every member to help make RahulVerse a respectful, passionate, and positive space for cricket fans.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PlatformLayout>
      <PlatformContainer size="lg" className="py-8 sm:py-12">
        <PlatformPageHeader
          title="Terms of Service"
          description="The rules of our community — built for KL Rahul fans and cricket lovers."
          eyebrow="RAHULVERSE POLICIES"
          backHref="/"
          backLabel="Back to Home"
        />

        {/* Hero Card */}
        <div
          className="relative overflow-hidden rounded-3xl border p-6 sm:p-8 mb-8"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-10 blur-3xl"
            style={{ background: "var(--accent)" }}
          />

          <div className="relative flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <Scale size={24} />
            </div>

            <div>
              <h2
                className="text-xl sm:text-2xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                One Rahul. Millions of Fans. One Universe.
              </h2>

              <p
                className="mt-3 leading-7"
                style={{ color: "var(--text-secondary)" }}
              >
                RahulVerse is a place for passionate fans to celebrate KL Rahul,
                discuss cricket, share opinions, connect with fellow supporters,
                and enjoy the game. These terms help us keep that community
                welcoming, responsible, and respectful.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm">
                <Info size={16} style={{ color: "var(--text-muted)" }} />
                <span style={{ color: "var(--text-muted)" }}>
                  Last updated: November 23, 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div
          className="mb-8 rounded-2xl border p-4 sm:p-5 flex gap-3"
          style={{
            background: "var(--accent-soft)",
            borderColor: "var(--border)",
          }}
        >
          <Info
            size={20}
            className="shrink-0 mt-0.5"
            style={{ color: "var(--accent)" }}
          />
          <p
            className="text-sm leading-6"
            style={{ color: "var(--text-secondary)" }}
          >
            These Terms of Service are a general draft for RahulVerse and should
            be reviewed and finalized before being treated as legally binding
            terms for the live platform.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.number}
                className="rounded-2xl border p-5 sm:p-7 transition-colors"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--surface-hover)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div
                      className="mb-1 text-xs font-semibold tracking-wider"
                      style={{ color: "var(--accent)" }}
                    >
                      SECTION {section.number}
                    </div>

                    <h2
                      className="text-lg sm:text-xl font-bold mb-3"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {section.title}
                    </h2>

                    <div className="space-y-3">
                      {section.content.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm sm:text-base leading-7 whitespace-pre-line"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Related Policies */}
        <div
          className="mt-10 rounded-3xl border p-6 sm:p-8"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <h2
            className="text-xl font-bold mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            Explore Our Community Policies
          </h2>

          <p
            className="text-sm leading-6 mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            Learn more about your privacy, how to interact with the community,
            and how to get help on RahulVerse.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                title: "Privacy Policy",
                description: "Understand privacy and your information.",
                href: "/privacy",
                icon: ShieldCheck,
              },
              {
                title: "Community Guidelines",
                description: "Keep the fan community respectful.",
                href: "/community-guidelines",
                icon: Heart,
              },
              {
                title: "Cookie Policy",
                description: "Learn about cookies and sessions.",
                href: "/cookies",
                icon: Globe,
              },
              {
                title: "Help Center",
                description: "Find answers and platform guidance.",
                href: "/help",
                icon: MessageCircle,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl border p-4 transition-all hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3
                      className="font-semibold text-sm"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--text-muted)" }}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-8 text-center pb-4">
          <p
            className="text-sm mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            Have questions about these terms?
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-sm transition-all hover:opacity-90"
            style={{
              background: "var(--accent)",
              color: "white",
            }}
          >
            Contact Us
            <ArrowRight size={16} />
          </Link>

          <p
            className="mt-6 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            Made with ❤️ for KL Rahul fans and cricket lovers.
          </p>
        </div>
      </PlatformContainer>
    </PlatformLayout>
  );
}
