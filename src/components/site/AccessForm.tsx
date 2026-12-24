import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { accessRequestSchema } from "@/lib/access";
import { requestAccess } from "@/lib/access.functions";
import { cn } from "@/lib/utils";

type Props = {
  source: string;
  tone?: "light" | "ink";
  className?: string;
};

export function AccessForm({ source, tone = "light", className }: Props) {
  const inputId = useId();
  const navigate = useNavigate();
  const send = useServerFn(requestAccess);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        void navigate({ to: "/welcome" });
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    },
    onError: () => setMessage("Something went wrong. Please try again."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = accessRequestSchema.safeParse({ email, source, trap });
    if (!parsed.success) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setMessage(null);
    mutation.mutate({ data: { email, source, trap } });
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("flex flex-col gap-3", className)}>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <input
        id={inputId}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground shadow-xs outline-hidden transition-shadow placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/30"
      />
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        className="hidden"
      />
      <Button
        type="submit"
        variant="cta"
        size="cta"
        disabled={mutation.isPending}
        className={cn("w-full whitespace-normal", tone === "ink" && "ring-1 ring-ink-foreground/25")}
      >
        GET ACCESS TO BEYOND SELF
        <ArrowRight />
      </Button>
      {message ? (
        <p
          role="alert"
          className={cn("text-sm font-medium", tone === "ink" ? "text-ink-foreground" : "text-destructive")}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
