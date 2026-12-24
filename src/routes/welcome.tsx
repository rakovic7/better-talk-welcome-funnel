import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Logo, Scribble } from "@/components/site/ui";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "You've taken the first step — Beyond Self" },
      { name: "description", content: "Your email is in. Continue with the process of joining Beyond Self." },
      { property: "og:title", content: "You've taken the first step — Beyond Self" },
      { property: "og:description", content: "Continue with the process of joining Beyond Self." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      <header className="border-b border-border bg-background px-5">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center">
          <Link to="/" aria-label="Beyond Self">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="grid flex-1 place-items-center px-5 py-16">
        <div className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-card sm:p-12">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-highlight/60 text-mint-foreground">
            <Check className="size-7" strokeWidth={3} />
          </span>
          <h1 className="mt-6 text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl">
            You've taken the <Scribble>first step</Scribble>.
          </h1>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted-foreground">
            Your email is in. This is where you continue with the process of joining the community.
          </p>
          <p className="mt-6 font-hand text-3xl text-scribble">Become more. Live for more.</p>
          <Link
            to="/"
            className="mt-8 inline-block text-sm font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Back to Beyond Self
          </Link>
        </div>
      </main>
    </div>
  );
}
