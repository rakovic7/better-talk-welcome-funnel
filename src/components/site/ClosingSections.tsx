import afterAsset from "@/assets/after.jpg.asset.json";
import beforeAsset from "@/assets/before.jpg.asset.json";

import { AccessButton } from "./AccessPopup";
import { CheckItem, Eyebrow, Heading, Logo, Marker, Prose, Scribble, Section, XItem } from "./ui";

const community = [
  "Connect with other men who want more out of life.",
  "Exchange ideas and learn from different perspectives.",
  "Ask questions and participate in discussions.",
  "Share experiences and discuss what you're working on.",
  "Discover useful resources and educational material.",
  "Continue developing yourself alongside like-minded people.",
];

export function NotAll() {
  return (
    <Section tint>
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          And that's <Scribble>not all</Scribble>...
        </Heading>
        <Prose className="mt-6">
          <p>
            Beyond Self isn't designed to be another online course that you purchase, watch for a few days,
            and eventually forget about.
          </p>
          <p>Because let's face it...</p>
          <p>
            You can have access to the best information in the world and still make absolutely no progress if
            you never put it into practice.
          </p>
          <p className="text-xl leading-snug">
            <strong>
              <Marker>That's why Beyond Self is more than an educational library.</Marker>
            </strong>
          </p>
        </Prose>
      </div>

      <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-border bg-card p-7 shadow-card sm:p-10">
        <p className="font-bold text-foreground">It's also a community where you can:</p>
        <ul className="mt-5 grid gap-x-10 gap-y-4 leading-relaxed text-muted-foreground md:grid-cols-2">
          {community.map((line) => (
            <CheckItem key={line}>{line}</CheckItem>
          ))}
        </ul>
      </div>

      <Prose className="mx-auto mt-10 max-w-2xl text-center">
        <p>You don't have to pretend that you've got everything figured out.</p>
        <p>You don't have to be the most successful, disciplined, or confident person in the room.</p>
        <p>
          You simply need to be willing to learn, improve, and take responsibility for your own development.
        </p>
      </Prose>
    </Section>
  );
}

const dontBelieve = [
  "Because we don't believe personal development should be reduced to a collection of superficial achievements.",
  "We don't believe that looking rich automatically makes you successful.",
  "We don't believe that having a muscular physique automatically makes you confident.",
  "We don't believe that manipulating people is the same as having social skills.",
  "And we don't believe that constantly consuming motivational content is the same as making progress.",
];

const weFocus = [
  "We focus on practical knowledge you can put into action.",
  "We focus on developing discipline rather than depending on motivation.",
  "We focus on building genuine confidence rather than pretending to be someone you're not.",
  "We focus on meaningful relationships rather than collecting attention.",
  "And we focus on purpose, responsibility, and character—not just what you can get out of life, but what you can contribute to it.",
];

export function Different() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          Why is Beyond Self <Scribble>different</Scribble>?
        </Heading>
        <Prose className="mt-6">
          <p>There are thousands of self-improvement accounts, courses, books, and communities out there.</p>
          <p>So why should you care about Beyond Self?</p>
        </Prose>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-highlight/70 bg-surface p-7 sm:p-8">
          <ul className="space-y-4 leading-relaxed text-muted-foreground">
            {dontBelieve.map((line) => (
              <XItem key={line}>{line}</XItem>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
          <p className="font-bold text-foreground">
            Instead, we focus on developing the qualities that actually make a difference in your life.
          </p>
          <ul className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            {weFocus.map((line) => (
              <CheckItem key={line}>{line}</CheckItem>
            ))}
          </ul>
        </div>
      </div>

      <Prose className="mx-auto mt-12 max-w-2xl text-center">
        <p>
          Because the ultimate goal isn't simply to become better than the man standing next to you.
        </p>
        <p className="text-2xl leading-snug">
          <strong>
            <Marker>
              It's to become better than the man you were yesterday—and use that growth to make a difference
              beyond yourself.
            </Marker>
          </strong>
        </p>
      </Prose>
    </Section>
  );
}

const roadmap = [
  { name: "IRON DISCIPLINE", text: "Develop better habits, focus, and self-control." },
  { name: "BUILT DIFFERENT", text: "Improve your physical development and personal presence." },
  { name: "THE MISSION", text: "Find direction, define your values, and build a meaningful future." },
  { name: "MAGNETIC", text: "Develop social confidence and stronger communication skills." },
  { name: "FIRST MOVE", text: "Become more confident taking initiative in dating." },
  { name: "UNSHAKEN", text: "Build healthier relationships and handle difficult situations with maturity." },
];

export function Roadmap() {
  return (
    <Section tint>
      <div className="mx-auto max-w-4xl text-center">
        <Heading>
          Don't take my word for it. Look at what you're <Marker>working toward</Marker>.
        </Heading>
        <Prose className="mt-6">
          <p className="text-xl">
            <strong>Your development doesn't have to be a guessing game.</strong>
          </p>
          <p>The Beyond Self learning roadmap is built around six areas:</p>
        </Prose>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
        {roadmap.map((r) => (
          <div key={r.name} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <p className="eyebrow text-[0.72rem]">{r.name}</p>
            <p className="mt-2.5 text-lg leading-snug font-semibold text-foreground">
              <span className="sr-only">— </span>
              {r.text}
            </p>
          </div>
        ))}
      </div>

      <Prose className="mx-auto mt-10 max-w-2xl text-center">
        <p>
          These are the areas we'll continue developing through educational resources and community
          discussions.
        </p>
        <p>No empty promises. No overnight transformation claims.</p>
        <p className="font-hand text-3xl text-scribble">Just a clear direction for the work ahead.</p>
      </Prose>
    </Section>
  );
}

const forWho = [
  "For the guy who is tired of wasting his potential.",
  "For the man who struggles with discipline and wants to finally become consistent.",
  "For the introvert who wants to develop his social skills and build a stronger circle.",
  "For the man who wants to improve his physique, appearance, and confidence.",
  "For the guy who has ambitions but still hasn't found a clear direction.",
  "For the man who wants to build meaningful relationships and become someone others can depend on.",
  "And for anyone who understands that personal development doesn't stop once you achieve one goal.",
];

const notFor = [
  "You expect to transform your life without putting in any effort.",
  "You're looking for overnight results or shortcuts.",
  "You want to manipulate other people.",
  "You only want to consume motivational content without applying anything.",
  "You're unwilling to take responsibility for your decisions.",
];

export function WhoFor() {
  return (
    <Section id="who">
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          Who is this <Scribble>for</Scribble>?
        </Heading>
        <Prose className="mt-6">
          <p>Beyond Self is for MEN who want more out of life.</p>
        </Prose>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-card sm:p-8">
          <ul className="space-y-4 leading-relaxed text-muted-foreground">
            {forWho.map((line) => (
              <CheckItem key={line}>{line}</CheckItem>
            ))}
          </ul>
          <div className="mt-7 border-t border-border pt-6">
            <p className="leading-relaxed font-semibold text-foreground">
              You don't need to have your life figured out. You don't need to be successful already. You
              don't need to be an expert.
            </p>
            <p className="mt-3 font-serif text-2xl text-foreground italic">
              You just need to be ready to start.
            </p>
          </div>
        </div>

        <div className="self-start rounded-3xl border border-highlight/70 bg-surface p-7 sm:p-8">
          <h3 className="font-bold text-foreground">This probably isn't for you if...</h3>
          <ul className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
            {notFor.map((line) => (
              <XItem key={line}>{line}</XItem>
            ))}
          </ul>
          <p className="mt-7 border-t border-highlight/70 pt-6 leading-relaxed text-muted-foreground">
            If that's what you're looking for, Beyond Self probably isn't the right place.
          </p>
        </div>
      </div>

      <p className="mt-10 text-center text-lg font-semibold text-foreground">
        But if you're serious about developing yourself, keep reading.
      </p>
    </Section>
  );
}

export function TwoChoices() {
  return (
    <Section tint>
      <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
        <div className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[32rem] lg:sticky lg:top-28">
          <figure className="absolute top-0 left-0 w-[58%] -rotate-6 rounded-sm bg-card p-3 pb-12 shadow-card">
            <img
              src={beforeAsset.url}
              alt="A man slouched on a couch at night, scrolling on his phone"
              width={1152}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
          <figure className="absolute right-0 bottom-0 w-[58%] rotate-3 rounded-sm bg-card p-3 pb-12 shadow-card">
            <img
              src={afterAsset.url}
              alt="The same man laughing with friends outdoors at sunset"
              width={1152}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <span aria-hidden="true" className="absolute top-1 right-2 text-scribble">
              ✱
            </span>
          </figure>
        </div>

        <div>
          <Heading>
            You have <Scribble>two choices</Scribble>.
          </Heading>
          <Prose className="mt-7">
            <p>You can keep doing what you've been doing.</p>
            <p>
              You can keep saving videos, watching motivational content, and telling yourself that you'll get
              serious about your life eventually.
            </p>
            <p>You can keep waiting for the perfect moment.</p>
            <p>
              You can keep telling yourself that you'll start when you have more time, more motivation, more
              confidence, or better circumstances.
            </p>
            <p className="font-hand text-4xl text-scribble">Or...</p>
            <p>You can decide that it's time to make a change.</p>
            <p>You can start developing the discipline you've been missing.</p>
            <p>You can work on your physical development.</p>
            <p>You can improve the way you communicate with people.</p>
            <p>You can start building meaningful relationships.</p>
            <p>You can finally give yourself a direction worth working toward.</p>
            <p>And you can do it without pretending that you have everything figured out already.</p>
            <p>
              <strong>
                I have done my job by showing you what Beyond Self is about and the areas you can start
                developing.
              </strong>
            </p>
            <p>Now it's your time to take action.</p>
            <p>You don't have to change your entire life today.</p>
            <p>But you do have to decide whether you're going to keep putting this off.</p>
          </Prose>
        </div>
      </div>
    </Section>
  );
}

const bonuses = [
  {
    name: "The Beyond Self community",
    text: "Connect with other men who want more out of life, ask questions, and take part in the discussions.",
  },
  {
    name: "The learning roadmap",
    text: "A clear direction for the work ahead, built around the six areas, so your development doesn't have to be a guessing game.",
  },
  {
    name: "Resources and educational material",
    text: "Useful resources you can explore at your own pace, whenever you're ready.",
  },
];

export function Bonuses() {
  return (
    <Section>
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>BONUSES</Eyebrow>
        <Heading className="mt-4">
          Join Beyond Self and you <Scribble>also get</Scribble>...
        </Heading>
      </div>

      <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
        {bonuses.map((b, i) => (
          <li key={b.name} className="rounded-3xl border border-highlight/70 bg-surface p-6 sm:p-7">
            <p className="inline-block rounded-full bg-cta px-3 py-1 text-xs font-bold tracking-widest text-cta-foreground">
              BONUS #{i + 1}
            </p>
            <h3 className="mt-4 font-serif text-2xl leading-snug text-foreground">{b.name}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 text-center">
        <AccessButton />
      </div>
    </Section>
  );
}

export function Offer() {
  return (
    <Section className="pb-10 sm:pb-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-card md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="p-7 sm:p-10">
          <Logo />
          <h2 className="mt-5 text-3xl leading-[1.1] font-bold tracking-tight sm:text-5xl">
            Become more. <Scribble>Live for more</Scribble>.
          </h2>
          <h3 className="mt-5 font-serif text-2xl leading-snug text-foreground italic">
            Your potential deserves more than another saved video.
          </h3>
          <Prose className="mt-5">
            <p>
              If you're ready to take your personal development seriously, we'd be glad to have you inside.
            </p>
          </Prose>
        </div>
        <div className="flex flex-col justify-center border-t border-border bg-surface p-7 sm:p-10 md:border-t-0 md:border-l">
          <p className="text-lg font-semibold text-foreground">
            Enter your email below and take the first step.
          </p>
          <AccessButton className="mt-5 w-full" />
        </div>
      </div>
    </Section>
  );
}

const faqs = [
  {
    q: "What exactly is Beyond Self?",
    a: [
      "Beyond Self is a personal-development community for men who want to improve their discipline, physical development, social skills, relationships, and sense of purpose.",
      "It combines educational resources with a community where members can connect, exchange ideas, and continue learning.",
    ],
  },
  {
    q: "Is this just another self-improvement course?",
    a: [
      "No. Beyond Self is built as a community and learning environment. The goal isn't simply to give you more information to consume, but to provide resources and a place to discuss and apply what you learn.",
    ],
  },
  {
    q: "Do I need previous experience?",
    a: [
      "Absolutely not. Whether you're just starting your self-improvement journey or have already spent years working on yourself, there will always be something you can develop further.",
    ],
  },
  {
    q: "What will I learn?",
    a: [
      "The learning roadmap covers six areas: discipline, physical development, purpose, social confidence, dating, and relationships.",
    ],
  },
  {
    q: "Do I need to participate every day?",
    a: [
      "No. You can engage at your own pace, explore the available resources, follow discussions, and participate whenever you're ready.",
    ],
  },
  {
    q: "Is Beyond Self only about masculinity?",
    a: [
      "Beyond Self is designed for men, but its focus is on practical personal development: becoming more disciplined, capable, confident, responsible, and purposeful.",
    ],
  },
  {
    q: "How do I join?",
    a: [
      "Enter your email address below. You'll be redirected to the next page to continue with the process of joining the community.",
    ],
  },
];

export function Faq() {
  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl">
        <Eyebrow>FAQs</Eyebrow>
        <Heading className="mt-4">Frequently asked questions</Heading>
        <div className="mt-10 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-bold text-foreground">{f.q}</h3>
              <div className="mt-2 space-y-2 leading-relaxed text-muted-foreground">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section className="px-5 pb-20 sm:pb-24">
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl bg-ink px-7 py-12 text-ink-foreground sm:px-14 sm:py-16">
        <span aria-hidden="true" className="absolute top-8 right-9 text-2xl text-cta">
          ✱
        </span>
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-[1.1] font-bold tracking-tight sm:text-6xl">
            It's time to{" "}
            <span className="font-serif text-[1.08em] font-normal italic underline decoration-1 underline-offset-[0.15em]">
              make a change
            </span>
            .
          </h2>
          <div className="mt-7 space-y-3 text-lg leading-relaxed text-ink-muted">
            <p>You already know that you want more out of life.</p>
            <p>You already know there are things you could be doing better.</p>
            <p>The only question left is:</p>
            <p className="text-xl font-bold text-ink-foreground">
              Are you going to keep waiting, or are you finally going to take action?
            </p>
            <p>
              Become more disciplined. Become more confident. Develop your potential. Build a life filled with
              purpose and meaning.
            </p>
          </div>
          <p className="mt-8 text-sm font-bold tracking-[0.18em] text-ink-foreground">
            BEYOND SELF — BECOME MORE. LIVE FOR MORE.
          </p>
          <AccessButton tone="ink" className="mt-5 w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3">
        <Logo className="text-base" />
        <p className="text-sm text-muted-foreground">© 2026 Beyond Self. All rights reserved.</p>
      </div>
    </footer>
  );
}
