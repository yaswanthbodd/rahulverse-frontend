
"use client";

import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  MessageCircle,
  Trophy,
  Users,
  Ban,
  Flag,
  UserCheck,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

export default function CommunityGuidelinesPage() {
  const guidelines = [
    {
      icon: Heart,
      title: "Respect KL Rahul and Fellow Fans",
      description:
        "RahulVerse is built for KL Rahul fans. Celebrate his performances, support him through every phase of his career, and respect fellow supporters. Everyone should feel welcome to express their fandom.",
      color: "text-pink-500",
      bg: "bg-pink-500/10",
    },
    {
      icon: MessageCircle,
      title: "Keep Cricket Discussions Healthy",
      description:
        "Share match reactions, opinions, predictions, analysis, and cricket discussions. Disagree with opinions when you want, but focus on the discussion instead of attacking the person.",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: Trophy,
      title: "Celebrate Cricket",
      description:
        "Celebrate KL Rahul's achievements, memorable innings, milestones, comebacks, and great cricket moments. Discuss other players, teams, tournaments, and matches with passion.",
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      icon: Users,
      title: "Respect Every Cricket Fan",
      description:
        "Fans support different players and teams. Treat them with respect, even when their opinions differ from yours. Healthy rivalries make cricket exciting; hostility does not.",
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      icon: UserCheck,
      title: "Be Authentic",
      description:
        "Represent yourself honestly. Do not impersonate KL Rahul, other players, public figures, other users, or official organizations.",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      icon: ShieldCheck,
      title: "Protect Privacy",
      description:
        "Do not share anyone's private information, personal contact details, confidential information, or private conversations without permission.",
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
  ];

  const prohibitedBehaviors = [
    "Harassment, bullying, or targeted abuse.",
    "Threats, intimidation, or hateful attacks.",
    "Sharing another person's private or personal information.",
    "Fake accounts or impersonation.",
    "Spam, scams, malicious links, or misleading promotions.",
    "Repeated disruptive behavior toward fans or users.",
    "Content intended to provoke, threaten, or harm other community members.",
    "Abusing reporting features to target someone simply for a different cricket opinion.",
  ];

  const principles = [
    "Support KL Rahul with passion.",
    "Celebrate cricket and its moments.",
    "Express your opinions freely and respectfully.",
    "Respect fans of other players and teams.",
    "Keep conversations fun, meaningful, and welcoming.",
  ];

  return (
    <PlatformLayout>
      <PlatformPageHeader
        title="Community Guidelines"
        description="A community built on KL Rahul fandom, cricket passion, respect, and the freedom to share your opinions. Let's make RahulVerse a place every fan enjoys being part of."
        eyebrow="The RahulVerse Code"
      />

      <PlatformContainer size="lg" className="py-10 sm:py-14">
        <div className="space-y-10">

          {/* Welcome Banner */}
          <section
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-9"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-red-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">
                <Heart className="h-8 w-8 fill-orange-500/20 text-orange-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  One Rahul. Millions of Fans. One Universe. ❤️
                </h2>

                <p
                  className="mt-3 max-w-3xl text-sm leading-7 sm:text-base"
                  style={{ color: "var(--text-secondary)" }}
                >
                  RahulVerse is a place for KL Rahul fans to connect, share their
                  passion, celebrate every innings, discuss cricket, and create
                  unforgettable fan moments. We welcome passionate opinions,
                  emotional reactions, and cricket rivalries—but respect should
                  always remain part of the game.
                </p>
              </div>
            </div>
          </section>

          {/* Our Community Values */}
          <section>
            <div className="mb-6">
              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                What Makes RahulVerse Special?
              </h2>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                These values help us build a community where KL Rahul fans and
                cricket lovers can enjoy being part of the conversation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {guidelines.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border p-5 sm:p-6"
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

          {/* Healthy Cricket Rivalry */}
          <section
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                <Trophy className="h-6 w-6 text-amber-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Rivalries Are Part of Cricket. Respect Is Part of RahulVerse.
                </h2>

                <p
                  className="mt-3 text-sm leading-7"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cricket brings emotions, passionate debates, celebrations,
                  disappointments, and rivalries. You can defend KL Rahul, debate
                  his performance, discuss selection decisions, compare players,
                  and express your opinions.
                </p>

                <p
                  className="mt-3 text-sm leading-7"
                  style={{ color: "var(--text-secondary)" }}
                >
                  You don't have to agree with everyone. But keep the debate
                  about cricket, performances, and opinions—not personal abuse
                  or attacks.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-green-500/10 p-4">
                <h3 className="flex items-center gap-2 font-semibold text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-5 w-5" />
                  Welcome
                </h3>

                <ul className="mt-3 space-y-2 text-sm leading-6 text-green-700 dark:text-green-300">
                  <li>• Passionate cricket debates</li>
                  <li>• Match reactions and predictions</li>
                  <li>• Player comparisons and analysis</li>
                  <li>• Supporting KL Rahul</li>
                  <li>• Respectful rivalries and banter</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-red-500/10 p-4">
                <h3 className="flex items-center gap-2 font-semibold text-red-600 dark:text-red-400">
                  <Ban className="h-5 w-5" />
                  Not Welcome
                </h3>

                <ul className="mt-3 space-y-2 text-sm leading-6 text-red-700 dark:text-red-300">
                  <li>• Personal attacks and harassment</li>
                  <li>• Threats and intimidation</li>
                  <li>• Targeted abuse of fans</li>
                  <li>• Hateful or discriminatory content</li>
                  <li>• Deliberate attempts to harm others</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Prohibited Behavior */}
          <section>
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                <Ban className="h-6 w-6 text-red-500" />
              </div>

              <div>
                <h2
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: "var(--text-primary)" }}
                >
                  Behaviors We Don't Accept
                </h2>

                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Passion for cricket should never become an excuse for harmful
                  behavior.
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl border p-5 sm:p-6"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <ul className="space-y-4">
                {prohibitedBehaviors.map((behavior, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Ban className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />

                    <span
                      className="text-sm leading-6"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {behavior}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Community Principles */}
          <section
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="mb-5 flex items-center gap-3">
              <Star className="h-6 w-6 text-orange-500" />

              <h2
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                The RahulVerse Principles
              </h2>
            </div>

            <div className="space-y-4">
              {principles.map((principle, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/10">
                    <CheckCircle2 className="h-4 w-4 text-orange-500" />
                  </div>

                  <p
                    className="text-sm leading-6 sm:text-base"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {principle}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Reporting */}
          <section className="rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Flag className="mt-1 h-7 w-7 shrink-0" />

                <div>
                  <h2 className="text-xl font-bold">
                    See Something That Doesn't Belong?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-white/90">
                    If you come across abuse, spam, impersonation, or other
                    concerning behavior, use our report page to share the details.
                  </p>
                </div>
              </div>

              <Link
                href="/report"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-orange-600 transition hover:bg-white/90"
              >
                Report an Issue
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Final Message */}
          <section className="py-5 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">
                <Heart className="h-7 w-7 fill-orange-500/20 text-orange-500" />
              </div>
            </div>

            <h2
              className="text-xl font-bold sm:text-2xl"
              style={{ color: "var(--text-primary)" }}
            >
              Passion for Rahul. Love for Cricket. Respect for Everyone.
            </h2>

            <p
              className="mx-auto mt-3 max-w-2xl text-sm leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              Let's build a universe where KL Rahul fans can celebrate, connect,
              debate, and enjoy cricket together. Every fan contributes to the
              spirit of RahulVerse.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                About RahulVerse
              </Link>

              <Link
                href="/help"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:border-orange-500"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                Help Center
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p
              className="mt-8 flex items-center justify-center gap-2 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Made with <Heart className="h-4 w-4 fill-red-500 text-red-500" />{" "}
              for KL Rahul fans and cricket lovers.
            </p>
          </section>

        </div>
      </PlatformContainer>
    </PlatformLayout>
  );
}
