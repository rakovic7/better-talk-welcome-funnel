import { Compass, Dumbbell, Flame, Heart, MessagesSquare, Shield, X } from "lucide-react";

import heroAsset from "@/assets/hero-collage.jpg.asset.json";

import { AccessButton, AccessPopup } from "./AccessPopup";
import { CheckItem, Eyebrow, Heading, Logo, Marker, Prose, Scribble, Section } from "./ui";

export function TopBar() {
  return (
    <div className="bg-ink px-4 py-2.5 text-center text-sm text-ink-foreground">
      <a href="#access" className="font-medium">
        <span className="font-bold">BEYOND SELF</span> — BECOME MORE. LIVE FOR MORE.
      </a>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5">
        <a href="#top" aria-label="Beyond Self">
          <Logo />
        </a>
        <nav className="flex items-center gap-7 text-sm text-muted-foreground">
          <a href="#inside" className="hidden transition-colors hover:text-foreground md:inline">
            What's inside
          </a>
          <a href="#who" className="hidden transition-colors hover:text-foreground md:inline">
            Who is this for
          </a>
          <a href="#faq" className="hidden transition-colors hover:text-foreground md:inline">
            FAQ
          </a>
          <AccessPopup>
            <button
              type="button"
              className="cursor-pointer rounded-xl bg-cta px-4 py-2.5 text-sm font-bold text-cta-foreground shadow-cta transition-transform active:translate-y-[2px]"
            >
              Get access
            </button>
          </AccessPopup>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="px-5 pt-16 pb-10 sm:pt-20">
      <div className="mx-auto w-full max-w-4xl text-center">
        <Eyebrow>BEYOND SELF</Eyebrow>
        <h1 className="mt-5 text-balance text-4xl leading-[1.08] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          For <Marker>MEN</Marker> who want <Scribble>more out of life</Scribble>...
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-balance font-serif text-2xl leading-snug text-muted-foreground italic sm:text-[1.7rem]">
          Become more disciplined. Build real confidence. Develop a stronger body. Find your purpose. And
          become the man you know you're capable of becoming.
        </p>
        <div className="mt-9">
          <AccessButton />
        </div>
      </div>

      <div className="relative mx-auto mt-14 w-full max-w-4xl">
        <span
          aria-hidden="true"
          className="absolute -top-5 -left-3 z-10 grid size-14 -rotate-6 place-items-center rounded-2xl border border-border bg-card text-scribble shadow-card sm:-left-6"
        >
          <Flame className="size-6" />
        </span>
        <span
          aria-hidden="true"
          className="absolute -right-3 -bottom-5 z-10 grid size-14 rotate-6 place-items-center rounded-2xl border border-border bg-card text-scribble shadow-card sm:-right-6"
        >
          <Compass className="size-6" />
        </span>
        <img
          src={heroAsset.url}
          alt="More than self-improvement: discipline, character, connection, purpose"
          width={1672}
          height={941}
          loading="eager"
          fetchPriority="high"
          className="aspect-[16/9] w-full rounded-3xl border border-border object-cover shadow-card"
        />
      </div>
    </section>
  );
}

export function Letter() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-hand text-3xl text-scribble sm:text-4xl">
          What's up, brother? Let me ask you something...
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-highlight/70 bg-surface p-6">
          <h2 className="text-lg font-bold text-foreground">Do you struggle with basic discipline?</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Do you wake up every day knowing you should be doing more, but somehow end up wasting
            hours on things that don't move your life forward?
          </p>
        </div>
        <div className="rounded-2xl border border-highlight/70 bg-surface p-6">
          <p className="leading-relaxed text-muted-foreground">
            Do you feel stuck in your life, unsure of what you're working toward and lack direction, and frustrated because you
            know you're capable of more?
          </p>
        </div>
        <div className="rounded-2xl border border-highlight/70 bg-surface p-6">
          <p className="leading-relaxed text-muted-foreground">
            Do you struggle to approach people, maintain conversations, make friends, or feel comfortable in
            social situations?
          </p>
        </div>
        <div className="rounded-2xl border border-highlight/70 bg-mint p-6">
          <p className="leading-relaxed text-muted-foreground">
            Maybe you want to build a better physique, improve your appearance, become more confident,
            develop meaningful relationships, or finally get your life moving in the right direction.
          </p>
        </div>
      </div>

      <Prose className="mx-auto mt-12 max-w-2xl">
        <p className="font-serif text-2xl text-foreground italic">But here's the problem...</p>
        <p>You want to improve your life. You want to become more disciplined, confident, capable, and fulfilled. But wanting more and actually making it happen are two very different things.</p>
        <p>Maybe you've tried following self-improvement advice. Maybe you've started working on yourself, only to feel overwhelmed by conflicting information, unsure where to focus, or struggling to stay consistent.</p>
        <p>You set new goals, make ambitious plans, and tell yourself that things are finally going to change.</p>
        <p>But then a few days pass.</p>
        <p>
          You fall back into old habits. You start procrastinating again. You lose momentum, get distracted, and find yourself putting off the very things that could move your life forward.
        </p>
        <p className="text-xl leading-snug">
          <strong>
            <Marker>
              And before you know it, another month has gone by, and you're still wondering why your life doesn't look any different.
            </Marker>
          </strong>
        </p>
        <p>But here's something you might be overlooking: you can't expect to build a different life while staying surrounded by the same influences, routines, and environments that keep you where you are.</p>
        <p>
          Your environment matters. The people you surround yourself with matter. Having others who share your ambitions, encourage your progress, challenge your excuses, and hold themselves to higher standards can make a tremendous difference.
        </p>
        <p>
          That's why having the right community matters. A place where you can connect with like-minded men, learn alongside people working toward similar goals, exchange experiences, share your progress, and hold each other accountable.
        </p>
        <p>You don't have to figure everything out alone. You just need the right knowledge, the right environment, and the willingness to put what you learn into action.</p>
        <p className="font-serif text-2xl text-foreground italic">
          It's time to surround yourself with people who want more out of life — and start building that life together.
        </p>
      </Prose>
    </Section>
  );
}

export function Introducing() {
  return (
    <Section id="access" tint>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <Eyebrow>INTRODUCING BEYOND SELF</Eyebrow>
          <Heading className="mt-4">
            The community for men who are ready to take their personal development{" "}
            <Scribble>seriously</Scribble>.
          </Heading>
          <Prose className="mt-6">
            <p>
              A place where you can develop the discipline, confidence, social skills, physical habits, and
              sense of purpose needed to build a more meaningful life.
            </p>
          </Prose>
          <ul className="mt-6 space-y-3 text-[1.05rem] font-semibold text-foreground">
            {[
              "Not another collection of motivational quotes.",
              "Not another get-rich-quick promise.",
              "Not another guru selling you an imaginary lifestyle.",
            ].map((line) => (
              <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <span className="mt-0.5 grid size-5.5 place-items-center rounded-full bg-highlight/60 text-mint-foreground">
                  <X className="size-3.5" strokeWidth={3} />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
          <Logo className="text-xl" />
          <p className="mt-5 font-serif text-2xl leading-snug text-foreground italic sm:text-[1.7rem]">
            A practical approach to becoming a more capable, confident, and purposeful man.
          </p>
          <AccessButton className="mt-7 w-full" />
        </div>
      </div>
    </Section>
  );
}

const scenario = [
  "You wake up with a clear direction and know exactly what you need to work on.",
  "You stop negotiating with yourself every time something becomes difficult.",
  "You develop the discipline to follow through on your commitments, even when you don't feel motivated.",
  "You build a body you're proud of, take better care of your appearance, and develop the confidence that comes from looking after yourself.",
  "You walk into a room and no longer spend the entire time worrying about what other people think.",
  "You know how to start conversations, meet new people, build friendships, and express yourself without constantly second-guessing everything you say.",
  "You have goals that actually mean something to you.",
  "You know what kind of man you want to become, and your everyday decisions begin reflecting that.",
  "And when life throws something difficult your way, you have the perspective and self-control to handle it without losing yourself.",
];

export function WhatIf() {
  return (
    <Section>
      <div className="mx-auto max-w-4xl text-center">
        <Heading>
          What if you could finally start <Scribble>putting it all together</Scribble>?
        </Heading>
        <p className="mt-6 font-serif text-2xl text-muted-foreground italic">
          Just imagine the following scenario...
        </p>
      </div>

      <ul className="mx-auto mt-12 grid max-w-5xl gap-x-12 gap-y-5 text-[1.05rem] leading-relaxed text-muted-foreground md:grid-cols-2">
        {scenario.map((line) => (
          <CheckItem key={line}>{line}</CheckItem>
        ))}
      </ul>

      <Prose className="mx-auto mt-14 max-w-2xl text-center">
        <p className="text-2xl leading-snug">
          <strong>
            <Marker>Now, wouldn't that be a better way to live?</Marker>
          </strong>
        </p>
        <p>I'm not saying you'll achieve all of this by tomorrow.</p>
        <p>
          But what if you stopped trying to improve one random part of your life at a time and started
          developing yourself as a whole?
        </p>
        <p>
          What if you had access to the knowledge, resources, and environment to help you work on the things
          that actually matter?
        </p>
        <p className="font-hand text-3xl text-scribble">That's the idea behind Beyond Self.</p>
      </Prose>
    </Section>
  );
}

const areas = [
  { icon: Flame, text: "Discipline and mindset." },
  { icon: Dumbbell, text: "Physical development and personal presence." },
  { icon: Compass, text: "Purpose, identity, and direction." },
  { icon: MessagesSquare, text: "Social confidence and communication." },
  { icon: Heart, text: "Dating and romantic relationships." },
  { icon: Shield, text: "Boundaries and relationship skills." },
];

const youCan = [
  "You can have an impressive physique but struggle to communicate with people.",
  "You can be ambitious but lack the discipline to follow through.",
  "You can make money but have absolutely no idea what you're doing with your life.",
  "You can spend years working on yourself and still neglect the relationships that make life meaningful.",
];

export function WhatIs() {
  return (
    <Section tint>
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          What is <Marker>Beyond Self</Marker>?
        </Heading>
        <Prose className="mt-6">
          <p>
            Beyond Self is a personal-development community designed for men who want to unlock their
            potential and build a successful, purposeful, and meaningful future.
          </p>
          <p>It's built around six important areas of development:</p>
        </Prose>
      </div>

      <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map(({ icon: Icon, text }, i) => (
          <li
            key={text}
            className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card"
          >
            <span className="grid size-11 place-items-center rounded-xl border border-border text-scribble">
              <Icon className="size-5" />
            </span>
            <span className="font-medium text-foreground">
              <span className="mr-1.5 font-serif text-xl text-scribble italic">{i + 1}.</span>
              {text}
            </span>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-16 max-w-3xl text-center">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Why these <Scribble>six</Scribble>?
        </h3>
        <Prose className="mt-5">
          <p>Because becoming a better man isn't about mastering just one thing.</p>
        </Prose>
      </div>

      <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {youCan.map((line) => (
          <p
            key={line}
            className="rounded-2xl border border-highlight/70 bg-background p-5 leading-relaxed text-muted-foreground"
          >
            {line}
          </p>
        ))}
      </div>

      <Prose className="mx-auto mt-10 max-w-2xl text-center">
        <p>The truth is that all these areas influence one another.</p>
        <p>And that's why Beyond Self takes a broader approach.</p>
        <p>
          Instead of leaving you to piece together random information from hundreds of different sources,
          we're building a structured learning environment around the areas that matter.
        </p>
        <p className="text-xl">
          <strong>Here's exactly what you'll be working on.</strong>
        </p>
      </Prose>
    </Section>
  );
}
