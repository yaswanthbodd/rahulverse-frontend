
"use client";

import Link from "next/link";
import {
  Shield,
  Database,
  Cookie,
  Lock,
  Eye,
  UserRound,
  Globe,
  Baby,
  RefreshCw,
  Mail,
  Heart,
  ArrowRight,
  Info,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

export default function PrivacyPage() {
  const privacySections = [
    {
      icon: UserRound,
      title: "1. Information You Provide",
      content: [
        "When you create or use a RahulVerse account, you may provide information such as your name, username, email address, profile details, and account credentials.",
        "You may also provide information when you create posts, write comments, interact with other fans, contact us, or submit reports.",
      ],
    },
    {
      icon: Database,
      title: "2. Content and Activity",
      content: [
        "RahulVerse is a social platform for KL Rahul fans and cricket lovers. Information you create or share may include posts, comments, likes, follows, profile information, and other interactions.",
        "Your activity may be processed to provide platform features such as displaying posts, managing interactions, and showing content in relevant feeds.",
      ],
    },
    {
      icon: Shield,
      title: "3. How We Use Information",
      content: [
        "Information may be used to operate and maintain RahulVerse, create and manage accounts, provide social features, personalize your experience, improve platform functionality, maintain community safety, and respond to support requests.",
        "We aim to use information only for purposes relevant to providing and improving the platform.",
      ],
    },
    {
      icon: Eye,
      title: "4. Information Visibility",
      content: [
        "Content you publish or interactions you make may be visible to other users depending on the features and privacy settings available on RahulVerse.",
        "Before sharing content, consider that posts, comments, profile information, and interactions may be viewed, copied, or shared by other users.",
      ],
    },
    {
      icon: Cookie,
      title: "5. Cookies and Session Information",
      content: [
        "RahulVerse may use cookies or similar technologies to support authentication, session management, security, and essential platform functionality.",
        "If authentication cookies are used, they may help maintain your login session and support account security. Cookie behavior depends on the application's implemented configuration.",
      ],
    },
    {
      icon: Lock,
      title: "6. Data Security",
      content: [
        "We aim to protect account information and platform data through appropriate security measures. However, no website, application, or internet transmission can be guaranteed to be completely secure.",
        "Users should keep their login credentials confidential and notify us if they suspect unauthorized access to their accounts.",
      ],
    },
    {
      icon: UserRound,
      title: "7. Your Choices",
      content: [
        "You should review the information you share on RahulVerse and use available profile or account controls to manage your information.",
        "If you need assistance with your account or have a privacy-related concern, you can contact us through the available support channels.",
      ],
    },
    {
      icon: Globe,
      title: "8. Third-Party Services",
      content: [
        "RahulVerse may rely on third-party services to support hosting, infrastructure, media storage, security, or other platform functionality.",
        "Those services may process information as necessary for their respective functions and are subject to their own policies and practices.",
      ],
    },
    {
      icon: Baby,
      title: "9. Children's Privacy",
      content: [
        "RahulVerse is not intended to collect personal information from children in violation of applicable laws. If you believe a child has provided personal information inappropriately, please contact us so the concern can be reviewed.",
      ],
    },
    {
      icon: RefreshCw,
      title: "10. Changes to This Policy",
      content: [
        "This Privacy Policy may be updated as RahulVerse evolves, new features are introduced, or privacy practices change.",
        "When updates are made, the revised policy should be published on this page with an updated effective date where applicable.",
      ],
    },
  ];

  const lastUpdated = "November 23, 2026";

  return (
    <PlatformLayout>
      <PlatformPageHeader
        title="Privacy Policy"
        description="Your privacy matters. Learn about information associated with your RahulVerse account, your posts, and your interactions within our KL Rahul fan community."
        eyebrow="Your Privacy Matters"
      />

      <PlatformContainer size="lg" className="py-10 sm:py-14">
        <div className="space-y-8">

          {/* Intro */}
          <section
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <Shield className="h-6 w-6 text-blue-500" />
                </div>

                <div>
                  <h2
                    className="text-xl font-bold sm:text-2xl"
                    style={{ color: "var(--text-primary)" }}
                  >
                    Your Data. Your Community. Your Privacy.
                  </h2>

                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Last updated: {lastUpdated}
                  </p>
                </div>
              </div>

              <p
                className="mt-5 text-sm leading-7 sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                RahulVerse is a community built for KL Rahul fans and cricket
                lovers to connect, share their passion, discuss cricket, and
                interact with one another. This Privacy Policy describes the
                types of information that may be associated with your use of
                RahulVerse and how that information may be used.
              </p>

              <p
                className="mt-3 text-sm leading-7 sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                Our goal is to be transparent about privacy and encourage
                responsible sharing within our community.
              </p>
            </div>
          </section>

          {/* Important Note */}
          <section className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />

              <div>
                <h2 className="font-semibold text-amber-700 dark:text-amber-400">
                  Important
                </h2>
                <p className="mt-1 text-sm leading-6 text-amber-700 dark:text-amber-400">
                  This policy describes general privacy practices and may need
                  to be updated to match the exact data collection, storage,
                  retention, third-party integrations, and account deletion
                  capabilities implemented in RahulVerse.
                </p>
              </div>
            </div>
          </section>

          {/* Policy Sections */}
          <section className="space-y-4">
            {privacySections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.title}
                  className="rounded-2xl border p-5 sm:p-7"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                      <Icon className="h-5 w-5 text-orange-500" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2
                        className="text-base font-bold sm:text-lg"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {section.title}
                      </h2>

                      <div
                        className="mt-3 space-y-3 text-sm leading-7"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {section.content.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Responsible Sharing */}
          <section
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-500/10">
                <Heart className="h-6 w-6 text-pink-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Share Responsibly
                </h2>

                <p
                  className="mt-3 text-sm leading-7"
                  style={{ color: "var(--text-secondary)" }}
                >
                  RahulVerse is a place to celebrate KL Rahul, discuss cricket,
                  share opinions, and connect with fellow fans. Please avoid
                  posting sensitive personal information, passwords, financial
                  details, private contact information, or anything you would
                  not want others to see.
                </p>

                <Link
                  href="/community-guidelines"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600"
                >
                  Read Community Guidelines
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-7 w-7 shrink-0" />

                <div>
                  <h2 className="text-xl font-bold">
                    Questions About Your Privacy?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-white/90">
                    If you have a question, concern, or request regarding
                    information associated with your RahulVerse account, visit
                    our Contact page.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-orange-600 transition hover:bg-white/90"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Related Links */}
          <section className="flex flex-wrap justify-center gap-3">
            <Link
              href="/terms"
              className="rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              Terms of Service
            </Link>

            <Link
              href="/cookies"
              className="rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              Cookie Policy
            </Link>

            <Link
              href="/help"
              className="rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              Help Center
            </Link>
          </section>

          {/* Footer Message */}
          <div className="py-4 text-center">
            <p
              className="flex items-center justify-center gap-2 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Made with <Heart className="h-4 w-4 fill-red-500 text-red-500" />{" "}
              for KL Rahul fans and cricket lovers.
            </p>
          </div>

        </div>
      </PlatformContainer>
    </PlatformLayout>
  );
}
