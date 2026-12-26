import { Compass, Dumbbell, Flame, Heart, MessagesSquare, Shield, type LucideIcon } from "lucide-react";

import coursesAsset from "@/assets/courses.jpg.asset.json";

import { CheckItem, Eyebrow, Heading, Marker, Prose, Scribble, Section } from "./ui";

type Line = string | { bold: string };

type Module = {
  num: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  intro: Line[];
  explore: string[];
  outro: string[];
  closing: string;
};

const modules: Module[] = [
  {
    num: "01",
    name: "IRON DISCIPLINE",
    icon: Flame,
    tagline: "Build the self-discipline to do what needs to be done, regardless of how you feel.",
    intro: [
      "Do you constantly find yourself putting things off?",
      "You know you should be studying, working, training, or doing something productive.",
      "But somehow, you end up scrolling through your phone, watching another video, or convincing yourself that you'll start tomorrow.",
      "And the worst part?",
      "You know exactly what you're doing.",
      "Iron Discipline is designed to help you understand the psychology behind your habits and develop the self-control needed to stop repeating the same mistakes.",
    ],
    explore: [
      "How to build habits that actually stick.",
      "How to overcome procrastination and stop wasting your time.",
      "How to develop consistency without relying on motivation.",
      "How to improve your focus and eliminate unnecessary distractions.",
      "How to break unwanted habits and regain control of your daily routine.",
      "How to build a system that makes following through easier.",
    ],
    outro: [
      "Imagine being able to trust yourself again.",
      "No more constantly making promises you don't keep.",
      "No more waiting until you feel motivated.",
    ],
    closing: "Develop the discipline you need to take control of your life.",
  },
  {
    num: "02",
    name: "BUILT DIFFERENT",
    icon: Dumbbell,
    tagline:
      "Build a stronger physique, improve your appearance, and develop confidence in your physical presence.",
    intro: [
      "Let's be honest.",
      "Most men want to look better, feel stronger, and become more comfortable with the way they present themselves.",
      "But knowing where to start can be confusing.",
      "One person tells you to train a certain way. Another recommends a completely different diet. You spend hours researching routines, supplements, grooming advice, and exercises without ever developing a consistent plan.",
      "Built Different is about understanding the fundamentals of physical development without getting lost in unnecessary complexity.",
    ],
    explore: [
      "How to structure a sustainable training routine.",
      "The fundamentals of nutrition and building better eating habits.",
      "How sleep and recovery influence your progress.",
      "Grooming and personal presentation.",
      "Posture and physical presence.",
      "How to build a healthier relationship with your body.",
    ],
    outro: [
      "You don't need to follow every fitness trend or spend your life obsessing over your appearance.",
      "You need to understand what works, develop consistent habits, and give yourself the opportunity to improve.",
    ],
    closing: "Build a body you're proud of and take responsibility for your physical development.",
  },
  {
    num: "03",
    name: "THE MISSION",
    icon: Compass,
    tagline: "Find your direction, understand your purpose, and stop drifting through life.",
    intro: [
      "Have you ever felt like you're just going through the motions?",
      "You wake up, complete your daily responsibilities, scroll through social media, and go to sleep.",
      "Another day passes.",
      "And when you finally stop to think about your future, you realize that you haven't really decided what you want from life.",
      "You have ambitions, but no clear direction.",
      "You have ideas, but no concrete plan.",
      "And deep down, you know you don't want to spend the next five or ten years living the exact same way.",
      "The Mission is about helping you discover what matters, understand your priorities, and start building a life around something meaningful.",
    ],
    explore: [
      "How to identify your values and personal priorities.",
      "How to understand your strengths and weaknesses.",
      "How to set meaningful goals instead of chasing random achievements.",
      "How to develop a clearer sense of identity.",
      "How to create a personal direction and plan for your future.",
      "How to connect your daily actions with something bigger than yourself.",
    ],
    outro: ["Because there's a difference between simply being busy and actually moving toward something."],
    closing: "Stop drifting through life. Start building a life with direction and purpose.",
  },
  {
    num: "04",
    name: "MAGNETIC",
    icon: MessagesSquare,
    tagline: "Develop the social skills and confidence to connect with people wherever you go.",
    intro: [
      "Do you struggle to approach people?",
      "Do you find yourself standing in the corner of a room, waiting for someone else to start a conversation?",
      "Do you overthink what you're going to say, worry about how you'll be perceived, or run out of things to talk about after a few minutes?",
      "Maybe you want to make more friends, expand your social circle, become more comfortable in groups, or simply stop feeling awkward around people.",
      "Here's something you need to understand:",
      {
        bold: "Social confidence isn't something you're either born with or without. It's a skill you can develop.",
      },
      "Magnetic is about learning how to communicate, connect with people, and become more comfortable in social situations.",
    ],
    explore: [
      "How to start conversations without making things awkward.",
      "How to keep conversations interesting and natural.",
      "How to become a better listener.",
      "How to overcome social hesitation and build confidence.",
      "How to make genuine friendships.",
      "How to expand your social circle.",
      "How to develop a stronger reputation through your actions and communication.",
    ],
    outro: [
      "Imagine being able to walk into a room and actually enjoy interacting with the people around you.",
      "Imagine no longer feeling like you have to rehearse every sentence before saying it.",
    ],
    closing: "Develop the social skills that make it easier to build meaningful connections.",
  },
  {
    num: "05",
    name: "FIRST MOVE",
    icon: Heart,
    tagline:
      "Develop the confidence to take initiative and navigate dating without pretending to be someone you're not.",
    intro: [
      "You see someone you'd like to meet.",
      "You think about approaching her.",
      "You rehearse what you're going to say, imagine every possible outcome, and eventually convince yourself not to do anything.",
      "Then you go home wondering what might have happened.",
      "Sound familiar?",
      "Dating can be confusing, especially when you're constantly exposed to contradictory advice, unrealistic expectations, and people selling you manipulation disguised as confidence.",
      "First Move focuses on the practical communication skills and self-confidence needed to approach dating in a healthier, more intentional way.",
    ],
    explore: [
      "How to approach and introduce yourself.",
      "How to communicate romantic interest.",
      "How to text without constantly overthinking.",
      "How to initiate and plan dates.",
      "How to handle rejection without letting it define you.",
      "How to develop healthy dating expectations.",
      "How to communicate honestly and respectfully.",
    ],
    outro: [
      "You don't need to memorize manipulative scripts or build a fake personality to impress someone.",
      "You need the confidence to be yourself, communicate clearly, and take initiative.",
    ],
    closing: "Stop letting fear make your decisions for you.",
  },
  {
    num: "06",
    name: "UNSHAKEN",
    icon: Shield,
    tagline: "Develop the emotional control and communication skills to build stronger relationships.",
    intro: [
      "Life isn't always going to go according to plan.",
      "People will disagree with you. You'll face uncomfortable conversations. You'll make mistakes, and sometimes you'll have to make difficult decisions.",
      "The question is: How will you respond?",
      "Do you avoid conflict because you don't know what to say?",
      "Do you struggle to establish boundaries?",
      "Do you allow frustration to dictate how you communicate?",
      "Or can you remain composed, express yourself clearly, and take responsibility for your actions?",
      "Unshaken is about developing the skills needed to navigate relationships with greater maturity and confidence.",
    ],
    explore: [
      "How to establish healthy boundaries.",
      "How to communicate your expectations.",
      "How to handle disagreements and conflict.",
      "How to develop emotional self-control.",
      "How to recognize unhealthy relationship patterns.",
      "How to take responsibility and repair relationships.",
    ],
    outro: [
      "Because becoming a stronger man doesn't mean becoming cold, aggressive, or impossible to approach.",
      "It means developing the ability to handle difficult situations without compromising your character.",
    ],
    closing: "Build stronger relationships. Stand by your values. Become someone others can rely on.",
  },
];

export function Modules() {
  return (
    <Section id="inside">
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          Here's what's inside <Scribble>Beyond Self</Scribble>
        </Heading>
      </div>

      <img
        src={coursesAsset.url}
        alt="The six Beyond Self courses: Iron Discipline, Built Different, The Mission, Magnetic, First Move and Unshaken"
        width={1672}
        height={941}
        loading="lazy"
        className="mx-auto mt-12 aspect-[1672/941] w-full max-w-5xl rounded-3xl border border-border object-cover shadow-card"
      />

      <div className="mt-14 space-y-6">
        {modules.map((m) => (
          <article
            key={m.num}
            className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10"
          >
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl border border-border text-scribble">
                <m.icon className="size-5.5" />
              </span>
              <Eyebrow>
                {m.num} — {m.name}
              </Eyebrow>
            </div>
            <h3 className="mt-5 max-w-3xl font-serif text-3xl leading-[1.15] text-foreground sm:text-4xl">
              {m.tagline}
            </h3>

            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
              <Prose>
                {m.intro.map((line) =>
                  typeof line === "string" ? (
                    <p key={line}>{line}</p>
                  ) : (
                    <p key={line.bold}>
                      <strong>{line.bold}</strong>
                    </p>
                  ),
                )}
              </Prose>

              <div className="self-start rounded-2xl border border-highlight/70 bg-surface p-6 sm:p-7">
                <p className="font-bold text-foreground">Inside, you'll explore:</p>
                <ul className="mt-4 space-y-3.5 leading-relaxed text-muted-foreground">
                  {m.explore.map((line) => (
                    <CheckItem key={line}>{line}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-7">
              <Prose>
                {m.outro.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="text-xl leading-snug">
                  <strong>
                    <Marker>{m.closing}</Marker>
                  </strong>
                </p>
              </Prose>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
