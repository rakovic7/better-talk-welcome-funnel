import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactElement } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import { Logo } from "./ui";

const KIT_FORM_UID = "73dc95821d";
const KIT_FORM_SRC = `https://beyondself1.kit.com/${KIT_FORM_UID}/index.js`;

/** The owner's Kit sign-up form. Kit's script draws the form right where its script tag sits. */
function EmbeddedForm() {
  const slot = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;

    const observer = new MutationObserver(() => {
      if (el.querySelector("form")) setLoaded(true);
    });
    observer.observe(el, { childList: true, subtree: true });

    const script = document.createElement("script");
    script.async = true;
    script.dataset["uid"] = KIT_FORM_UID;
    script.src = KIT_FORM_SRC;
    script.onerror = () => setFailed(true);
    el.appendChild(script);

    return () => {
      observer.disconnect();
      el.replaceChildren();
    };
  }, []);

  return (
    <div className="min-h-64">
      {!loaded && (
        <p role="status" className="py-24 text-center text-sm text-muted-foreground">
          {failed ? "The form could not load. Please refresh the page and try again." : "Loading the form…"}
        </p>
      )}
      <div ref={slot} data-testid="embedded-form-slot" />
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
