import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { Logo } from "./ui";

/** The embedded sign-up form shown inside every popup. Replace the slot below with the owner's embed. */
function EmbeddedForm() {
  return (
    <div
      data-testid="embedded-form-slot"
      className="grid min-h-64 place-items-center rounded-2xl border border-dashed border-border bg-surface p-6 text-center text-sm text-muted-foreground"
    >
      Your form will appear here.
    </div>
  );
}

/** Wraps any button so that clicking it opens the popup with the embedded form. */
export function AccessPopup({ children }: { children: ReactElement }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90dvh] max-w-[calc(100%-2rem)] gap-5 overflow-y-auto rounded-3xl border-border bg-card p-6 sm:max-w-lg sm:rounded-3xl sm:p-8">
        <DialogTitle asChild>
          <div>
            <Logo className="text-xl" />
            <span className="sr-only"> — get access</span>
          </div>
        </DialogTitle>
        <DialogDescription className="sr-only">Sign-up form</DialogDescription>
        <EmbeddedForm />
      </DialogContent>
    </Dialog>
  );
}

export function AccessButton({ tone = "light", className }: { tone?: "light" | "ink"; className?: string }) {
  return (
    <AccessPopup>
      <Button
        type="button"
        variant="cta"
        size="cta"
        className={cn("whitespace-normal", tone === "ink" && "ring-1 ring-ink-foreground/25", className)}
      >
        GET ACCESS TO BEYOND SELF
        <ArrowRight />
      </Button>
    </AccessPopup>
  );
}
