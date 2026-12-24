import { ArrowRight, Check, X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1 text-lg font-bold tracking-tight", className)}>
      Beyond
      <span className="font-serif text-[1.15em] font-normal italic">Self</span>
      <span aria-hidden="true" className="ml-0.5 text-scribble">
        ✱
      </span>
    </span>
  );
}

/** Serif italic phrase with a hand-drawn underline. Keep the phrase short: it does not wrap. */
export function Scribble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-block font-serif text-[1.08em] font-normal italic", className)}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.1em] left-0 h-[0.2em] w-full text-scribble"
      >
        <path
          d="M2 8 C 40 2, 80 11, 120 6 S 180 4, 198 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

export function Marker({ children }: { children: ReactNode }) {
  return <span className="marker">{children}</span>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "text-balance text-3xl leading-[1.12] font-bold tracking-tight sm:text-4xl lg:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Section({
  id,
  tint,
  children,
  className,
}: {
  id?: string;
  tint?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("px-5 py-20 sm:py-24", tint && "border-y border-border bg-surface", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

/** Body copy column. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "space-y-4 text-[1.05rem] leading-relaxed text-muted-foreground [&_strong]:font-semibold [&_strong]:text-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
      <span className="mt-0.5 grid size-5.5 place-items-center rounded-full bg-highlight/60 text-mint-foreground">
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function XItem({ children }: { children: ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
      <span className="mt-0.5 grid size-5.5 place-items-center rounded-full bg-background text-mint-foreground">
        <X className="size-3.5" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function CtaLink({ className }: { className?: string }) {
  return (
    <Button asChild variant="cta" size="cta" className={cn("whitespace-normal", className)}>
      <a href="#access">
        GET ACCESS TO BEYOND SELF
        <ArrowRight />
      </a>
    </Button>
  );
}
