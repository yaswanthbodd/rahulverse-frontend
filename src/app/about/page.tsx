import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Users,
  Trophy,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Flame,
} from "lucide-react";

import PlatformLayout from "@/components/platform/PlatformLayout";
import PlatformContainer from "@/components/platform/PlatformContainer";
import PlatformPageHeader from "@/components/platform/PlatformPageHeader";

const values = [
  {
    icon: MessageCircle,
    title: "Share your opinions",
    description:
      "Share your thoughts, match reactions, cricket opinions, and perspectives with fellow fans.",
  },
  {
    icon: Users,
    title: "Connect with fans",
    description:
      "Connect with people who follow the game, support the same teams, and enjoy the same passion.",
  },
  {
    icon: Trophy,
    title: "Celebrate cricket",
    description:
      "Celebrate performances, unforgettable moments, victories, comebacks, and the spirit of cricket.",
  },
  {
    icon: Heart,
    title: "Respect every fan",
    description:
      "Support healthy discussions where fans can express themselves while respecting different opinions.",
  },
];

const features = [
  {
    icon: MessageCircle,
    title: "Create & share posts",
    description:
      "Share your thoughts, opinions, cricket updates, images, and moments with the community.",
  },
  {
    icon: Heart,
    title: "Like & comment",
    description:
      "React to posts and join conversations with other cricket fans.",
  },
  {
    icon: Users,
    title: "Follow your people",
    description:
      "Follow fans whose opinions, interests, and cricket discussions you enjoy.",
  },
  {
    icon: Sparkles,
    title: "Discover discussions",
    description:
      "Explore posts from the wider community and discover new conversations.",
  },
];

export default function AboutPage() {
  return (
    <PlatformLayout>
      {/* PAGE HEADER */}
      <PlatformPageHeader
        eyebrow="About RahulVerse"
        title="Cricket is more than a game. It's a feeling."
        description="A place for cricket fans to express their passion, share opinions, connect with fellow fans, and celebrate every moment of the game."
      />

      {/* HERO SECTION */}
      <PlatformContainer>
        <section className="py-12 sm:py-16">
          <div
            className="relative overflow-hidden rounded-3xl border p-6 sm:p-10 lg:p-14"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--border)",
            }}
          >
            {/* Background decoration */}
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl"
              style={{
                background: "rgba(225, 29, 72, 0.12)",
              }}
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              {/* Hero text */}
              <div>
                <div
                  className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1.5"
                  style={{
                    background: "var(--accent-soft)",
                    borderColor: "var(--border)",
                  }}
                >
                  <Flame size={15} style={{ color: "var(--accent)" }} />

                  <span
                    className="text-xs font-semibold"
                    style={{ color: "var(--accent)" }}
                  >
                    Built for cricket fans
                  </span>
                </div>

                <h2
                  className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
                  style={{
                    color: "var(--text-primary)",
                    lineHeight: 1.15,
                  }}
                >
                  Every fan has a voice.
                  <span style={{ color: "var(--accent)" }}>
                    {" "}This is where it belongs.
                  </span>
                </h2>

                <p
                  className="mt-5 max-w-xl text-base leading-7"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cricket brings people together like nothing else.
                  RahulVerse is built around that connection — a space
                  where you can speak your mind, share your moments,
                  and find fans who understand your passion.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{
                      background: "var(--accent)",
                      textDecoration: "none",
                    }}
                  >
                    Join RahulVerse
                    <ArrowRight size={16} />
                  </Link>

                  <Link
                    href="/login"
                    className="inline-flex items-center rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:opacity-80"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                      textDecoration: "none",
                    }}
                  >
                    Already a member? Log in
                  </Link>
                </div>
              </div>

              {/* Visual section */}
              <div className="relative">
                <div
                  className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:min-h-[360px] sm:p-8"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      background:
                        "radial-gradient(circle at 80% 20%, rgba(225,29,72,0.22), transparent 50%)",
                    }}
                  />

                  <div className="relative">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                      style={{ background: "var(--accent)" }}
                    >
                      <Trophy size={24} />
                    </div>

                    <p
                      className="mt-6 text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      The fan experience
                    </p>

                    <h3
                      className="mt-2 text-2xl font-bold sm:text-3xl"
                      style={{ color: "var(--text-primary)" }}
                    >
                      Feel the game.
                      <br />
                      Share the passion.
                      <br />
                      Be part of the conversation.
                    </h3>
                  </div>

                  <div className="relative mt-8 flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold"
                        style={{
                          background: "var(--surface)",
                          color: "var(--text-primary)",
                          borderColor: "var(--background)",
                        }}
                      >
                        R
                      </div>
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold text-white"
                        style={{
                          background: "#2563eb",
                          borderColor: "var(--background)",
                        }}
                      >
                        C
                      </div>
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold text-white"
                        style={{
                          background: "#16a34a",
                          borderColor: "var(--background)",
                        }}
                      >
                        F
                      </div>
                    </div>

                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      One game. Millions of emotions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </PlatformContainer>

      {/* OUR MISSION */}
      <section
        className="border-y"
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <PlatformContainer>
          <div className="py-14 sm:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <Sparkles size={22} />
              </div>

              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                Our mission
              </p>

              <h2
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--text-primary)" }}
              >
                Making every cricket fan feel heard.
              </h2>

              <p
                className="mt-5 text-base leading-8 sm:text-lg"
                style={{ color: "var(--text-secondary)" }}
              >
                We want to create a cricket community where passion
                becomes conversation, conversations become connections,
                and every fan has a place to share what they feel
                about the game. Whether it is a match-winning innings,
                a controversial decision, or your favourite player's
                performance — your voice matters here.
              </p>
            </div>
          </div>
        </PlatformContainer>
      </section>

      {/* COMMUNITY VALUES */}
      <PlatformContainer>
        <section className="py-14 sm:py-20">
          <div className="mb-10 max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            >
              What we believe
            </p>

            <h2
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              The spirit of our community
            </h2>

            <p
              className="mt-4 text-base leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              The game is better when we experience it together.
              These values guide the kind of community we want to build.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border p-6 transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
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
                    {value.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </PlatformContainer>

      {/* PLATFORM FEATURES */}
      <section
        className="border-y"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface)",
        }}
      >
        <PlatformContainer>
          <div className="py-14 sm:py-20">
            <div className="mb-10 max-w-2xl">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--accent)" }}
              >
                The platform
              </p>

              <h2
                className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ color: "var(--text-primary)" }}
              >
                Built around your love for cricket.
              </h2>

              <p
                className="mt-4 text-base leading-7"
                style={{ color: "var(--text-secondary)" }}
              >
                More than scrolling. A place to participate, interact,
                and build your own cricket community.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex gap-4 rounded-2xl border p-5 sm:p-6"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--background)",
                    }}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3
                        className="font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {feature.title}
                      </h3>

                      <p
                        className="mt-2 text-sm leading-6"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PlatformContainer>
      </section>

      {/* COMMUNITY SAFETY */}
      <PlatformContainer>
        <section className="py-14 sm:py-20">
          <div
            className="flex flex-col gap-5 rounded-2xl border p-6 sm:flex-row sm:items-center sm:p-8"
            style={{
              borderColor: "var(--border)",
              background: "var(--surface-elevated)",
            }}
          >
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                background: "var(--accent-soft)",
                color: "var(--accent)",
              }}
            >
              <ShieldCheck size={23} />
            </div>

            <div className="flex-1">
              <h3
                className="text-xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                A community worth being part of
              </h3>

              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--text-secondary)" }}
              >
                We believe passionate cricket discussions and respect
                can go hand in hand. Help us make RahulVerse a welcoming
                place for every cricket fan.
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
          <div className="py-14 text-center sm:py-20">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--text-primary)" }}
            >
              Your cricket. Your opinions.
              <br />
              Your community.
            </h2>

            <p
              className="mx-auto mt-4 max-w-xl text-base leading-7"
              style={{ color: "var(--text-secondary)" }}
            >
              Don't just watch the game. Be part of the conversation.
              Join RahulVerse and connect with cricket fans.
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
                style={{
                  background: "var(--accent)",
                  textDecoration: "none",
                }}
              >
                Get started
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </PlatformContainer>
      </section>
    </PlatformLayout>
  );
}