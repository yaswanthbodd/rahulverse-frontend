
"use client";

import Link from "next/link";
import {
  Cookie,
  ShieldCheck,
  Lock,
  Settings,
  Globe,
  Eye,
  RefreshCw,
  ArrowRight,
  Info,
  MessageCircle,
  Heart,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

const sections = [
  {
    number: "01",
    title: "What Are Cookies?",
    icon: Cookie,
    content: [
      "Cookies are small text files that websites may store in your browser when you visit them. They help websites remember certain information and support functionality across visits or pages.",
      "Cookies and similar browser storage technologies may be used to support website functionality, authentication, security, and user preferences.",
    ],
  },
  {
    number: "02",
    title: "Essential Cookies",
    icon: ShieldCheck,
    content: [
      "Essential cookies or similar storage mechanisms may be required for RahulVerse to function properly.",
      "These technologies may help with account authentication, maintaining your login session, security, and enabling features that require a signed-in user.",
      "Without certain essential technologies, some platform functionality may not work as expected.",
    ],
  },
  {
    number: "03",
    title: "Authentication and Session Cookies",
    icon: Lock,
    content: [
      "RahulVerse may use cookies or similar mechanisms to maintain your authenticated session after you log in.",
      "These mechanisms help the platform recognize that you are signed in while navigating between pages and accessing account-related features.",
      "Authentication-related storage may be configured with security protections to help reduce unauthorized access. The exact implementation depends on the platform's current configuration.",
    ],
  },
  {
    number: "04",
    title: "Preferences and Settings",
    icon: Settings,
    content: [
      "RahulVerse may use browser storage or similar technologies to remember preferences and improve your experience.",
      "Preferences may include interface settings such as your selected theme or other choices, where these features are implemented.",
      "Preference storage is intended to make your experience more convenient and consistent.",
    ],
  },
  {
    number: "05",
    title: "Security and Platform Protection",
    icon: ShieldCheck,
    content: [
      "Certain cookies or browser storage technologies may help support account security, session management, and the reliable operation of RahulVerse.",
      "These mechanisms may help the platform maintain authentication state and protect certain features from unauthorized use.",
      "Cookies alone do not guarantee security, and RahulVerse may use additional security measures where appropriate.",
    ],
  },
  {
    number: "06",
    title: "Third-Party Cookies",
    icon: Globe,
    content: [
      "Some services integrated into RahulVerse may use their own cookies or similar technologies, depending on the integrations currently enabled.",
      "Third-party services operate under their own privacy and cookie policies. Their technologies and practices may differ from those of RahulVerse.",
      "We encourage you to review the privacy information of any third-party service you use through the platform.",
    ],
  },
  {
    number: "07",
    title: "Managing Cookies",
    icon: Settings,
    content: [
      "You can usually manage or delete cookies through your browser settings. Most browsers allow you to review stored cookies, remove them, or block cookies from certain websites.",
      "The controls available depend on your browser and device.",
      "Please remember that deleting or blocking certain cookies may log you out or affect features that depend on authentication, session information, or preferences.",
    ],
  },
  {
    number: "08",
    title: "What Happens If Cookies Are Disabled?",
    icon: Eye,
    content: [
      "If you block or disable essential cookies or session-related storage, some RahulVerse features may not function correctly.",
      "You may experience login problems, session interruptions, settings not being remembered, or difficulties accessing certain account-related functionality.",
      "For the best experience, we recommend allowing the essential browser technologies required for the platform to function.",
    ],
  },
  {
    number: "09",
    title: "Updates to This Cookie Policy",
    icon: RefreshCw,
    content: [
      "This Cookie Policy may be updated as RahulVerse develops, changes its technology, or introduces new functionality.",
      "Updates will be published on this page. We encourage you to review this policy periodically to stay informed about cookie and storage practices.",
    ],
  },
  {
    number: "10",
    title: "Contact Us",
    icon: MessageCircle,
    content: [
      "If you have questions about this Cookie Policy or how cookies and similar technologies may be used on RahulVerse, you can contact us through our Contact page.",
      "We appreciate your trust and want to make RahulVerse a comfortable and enjoyable space for KL Rahul fans and cricket lovers.",
    ],
  },
];

export default function CookiesPage() {
  return (
    <PlatformLayout>
      <PlatformContainer size="lg" className="py-8 sm:py-12">
        <PlatformPageHeader
          title="Cookie Policy"
          description="Understand how cookies and similar technologies may help RahulVerse work smoothly."
          eyebrow="RAHULVERSE POLICIES"
          backHref="/"
          backLabel="Back to Home"
        />

        {/* Hero Section */}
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
              <Cookie size={24} />
            </div>

            <div>
              <h2
                className="text-xl sm:text-2xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                A Better Experience for Every Fan
              </h2>

              <p
                className="mt-3 leading-7"
                style={{ color: "var(--text-secondary)" }}
              >
                RahulVerse uses or may use cookies and similar technologies to
                support essential platform functionality, account sessions,
                security, and preferences. Our goal is to make it easier for
                KL Rahul fans to connect and enjoy cricket discussions.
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
            This policy describes general cookie and storage practices.
            The actual cookies, storage technologies, third-party integrations,
            and retention behavior should be verified against RahulVerse's
            implemented configuration before publication.
          </p>
        </div>

        {/* Policy Sections */}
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

        {/* Browser Settings Note */}
        <div
          className="mt-8 rounded-2xl border p-5 sm:p-6"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-start gap-3">
            <Settings
              size={20}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--accent)" }}
            />

            <div>
              <h2
                className="font-bold text-lg mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                Your Browser, Your Choice
              </h2>

              <p
                className="text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                You can manage cookies through your browser settings.
                However, disabling technologies necessary for login or
                session management may affect your RahulVerse experience.
              </p>
            </div>
          </div>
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
            Explore Our Policies
          </h2>

          <p
            className="text-sm leading-6 mb-6"
            style={{ color: "var(--text-secondary)" }}
          >
            Learn about your privacy, the rules of our community, and
            responsible participation on RahulVerse.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                title: "Privacy Policy",
                description: "Understand how information may be handled.",
                href: "/privacy",
                icon: ShieldCheck,
              },
              {
                title: "Terms of Service",
                description: "Review the rules of using RahulVerse.",
                href: "/terms",
                icon: Lock,
              },
              {
                title: "Community Guidelines",
                description: "Keep the fan community respectful.",
                href: "/community-guidelines",
                icon: Heart,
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
            Have questions about cookies or browser storage?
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
