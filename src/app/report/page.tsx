
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Flag,
  MessageCircle,
  UserRound,
  FileText,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Heart,
  Trophy,
  HelpCircle,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

export default function ReportPage() {
  const [reportType, setReportType] = useState("");
  const [reportedUser, setReportedUser] = useState("");
  const [contentLink, setContentLink] = useState("");
  const [details, setDetails] = useState("");
  const [notice, setNotice] = useState("");

  const reportReasons = [
    {
      icon: MessageCircle,
      title: "Harassment or Bullying",
      description:
        "Personal attacks, targeted harassment, threats, or abusive behavior toward KL Rahul fans or other cricket fans.",
    },
    {
      icon: UserRound,
      title: "Fake Account or Impersonation",
      description:
        "Accounts pretending to be another user, a public figure, or someone they are not.",
    },
    {
      icon: Flag,
      title: "Offensive or Inappropriate Content",
      description:
        "Posts, comments, images, or content that are inappropriate or harmful to the community.",
    },
    {
      icon: FileText,
      title: "Spam or Misleading Content",
      description:
        "Repeated unwanted posts, suspicious links, scams, or misleading activity.",
    },
    {
      icon: ShieldAlert,
      title: "Other Community Violations",
      description:
        "Anything else that you believe violates RahulVerse community expectations.",
    },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setNotice(
      "Your report form is ready, but reporting is not connected to our backend yet. Your report has not been submitted or sent."
 
    );
  };

  return (
    <PlatformLayout>
      <PlatformPageHeader
        title="Report a Problem"
        description="Help us keep RahulVerse a safe and respectful space for KL Rahul fans and the cricket community. If you see something that doesn't belong, let us know."
        eyebrow="Community Safety"
      />

      <PlatformContainer size="lg" className="py-10 sm:py-14">
        <div className="space-y-10">

          {/* Welcome / Safety Banner */}
          <section
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-red-500/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-500/10">
                <ShieldAlert className="h-8 w-8 text-red-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Keep the RahulVerse Community Safe ❤️
                </h2>

                <p
                  className="mt-2 max-w-3xl text-sm leading-7 sm:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  RahulVerse is built for KL Rahul fans and cricket lovers to
                  connect, share opinions, celebrate performances, and discuss
                  cricket. Rivalries and strong opinions are part of the game,
                  but harassment, threats, and abuse should not be part of our
                  community.
                </p>
              </div>
            </div>
          </section>

          {/* Reportable Issues */}
          <section>
            <div className="mb-5">
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                What can you report?
              </h2>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                Report content or behavior that negatively affects the RahulVerse
                fan community.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {reportReasons.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border p-5"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                        <Icon className="h-5 w-5 text-red-500" />
                      </div>

                      <div>
                        <h3
                          className="font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {item.title}
                        </h3>

                        <p
                          className="mt-2 text-sm leading-6"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Report Form */}
          <section
            className="rounded-3xl border p-5 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                <Flag className="h-6 w-6 text-orange-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Submit a Report
                </h2>

                <p
                  className="mt-1 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Provide as much information as possible to help identify the
                  issue.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Report Category */}
              <div>
                <label
                  htmlFor="report-type"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Report Reason
                </label>

                <select
                  id="report-type"
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="">Select a reason</option>
                  <option value="harassment">Harassment or Bullying</option>
                  <option value="impersonation">Fake Account or Impersonation</option>
                  <option value="offensive">Offensive or Inappropriate Content</option>
                  <option value="spam">Spam or Misleading Content</option>
                  <option value="threats">Threats or Dangerous Behavior</option>
                  <option value="other">Other Community Violation</option>
                </select>
              </div>

              {/* Reported User */}
              <div>
                <label
                  htmlFor="reported-user"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Username or Profile (if known)
                </label>

                <input
                  id="reported-user"
                  type="text"
                  value={reportedUser}
                  onChange={(e) => setReportedUser(e.target.value)}
                  placeholder="Enter the username"
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Content URL */}
              <div>
                <label
                  htmlFor="content-link"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Link to Post or Comment (if available)
                </label>

                <input
                  id="content-link"
                  type="url"
                  value={contentLink}
                  onChange={(e) => setContentLink(e.target.value)}
                  placeholder="https://rahulverse.com/..."
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-orange-500"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              {/* Details */}
              <div>
                <label
                  htmlFor="report-details"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  Additional Details
                </label>

                <textarea
                  id="report-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe what happened and why you believe it should be reported..."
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

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                <Flag className="h-4 w-4" />
                Submit Report
              </button>

              {/* Status Notice */}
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

          {/* Reporting Tips */}
          <section
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              </div>

              <div>
                <h2
                  className="text-lg font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  Tips for submitting a report
                </h2>

                <ul
                  className="mt-4 space-y-3 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <li>
                    • Be specific about what happened and why you are reporting it.
                  </li>
                  <li>
                    • Include the username of the person involved whenever possible.
                  </li>
                  <li>
                    • Add the post or comment link if you have it.
                  </li>
                  <li>
                    • Report genuine concerns and avoid using reports to target fans
                    simply because they support a different team or player.
                  </li>
                  <li>
                    • Cricket disagreements, match opinions, and healthy rivalries
                    are welcome when expressed respectfully.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Community Guidelines CTA */}
          <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Trophy className="mt-1 h-7 w-7 shrink-0" />

                <div>
                  <h2 className="text-xl font-bold">
                    Passion for Rahul. Respect for Every Fan.
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-white/90">
                    Support KL Rahul, celebrate cricket, share your opinions, and
                    help make RahulVerse a welcoming place for everyone.
                  </p>
                </div>
              </div>

              <Link
                href="/community-guidelines"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-orange-600 transition hover:bg-white/90"
              >
                Read Community Guidelines
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Back to Help */}
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/help"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              <HelpCircle className="h-4 w-4" />
              Help Center
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Fan Message */}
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
