import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MailCheck, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  { name: "Community access", free: true },
  { name: "Community discussions", free: true },
  { name: "Connect with members", free: true },
  { name: "Share experiences & progress", free: true },
  { name: "Foundational resources", free: true },
  { name: "Advanced guides & lessons", free: false },
  { name: "Practical frameworks", free: false },
  { name: "Exercises & worksheets", free: false },
  { name: "Deeper educational resources", free: false },
];

const membershipLinks = { Free: "https://whop.com/beyondselfme/free-access-to-community-11", Plus: "https://whop.com/beyondselfme/beyond-self-plus/" };

function FeatureMark({ included, plan }: { included: boolean; plan: "Free" | "Plus" }) {
  return included ? (
    <span
      className={cn(
        "mx-auto grid size-7 place-items-center rounded-full",
        plan === "Free" ? "bg-free-plan/10 text-free-plan" : "bg-primary/10 text-primary",
      )}
    >
      <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
      <span className="sr-only">Included</span>
    </span>
  ) : (
    <span className="mx-auto grid size-7 place-items-center text-muted-foreground">
      <Minus aria-hidden="true" className="size-4" />
      <span className="sr-only">Not included</span>
    </span>
  );
}

function MembershipButton({ plan }: { plan: "Free" | "Plus" }) {
  const url = membershipLinks[plan];
  const label = plan === "Free" ? "JOIN FOR FREE" : "GET PLUS MEMBERSHIP";
  const className = cn(
    "h-auto min-h-14 w-full whitespace-normal rounded-lg px-3 py-4 text-xs font-bold tracking-wide lg:text-sm",
    plan === "Free" && "bg-free-plan text-free-plan-foreground hover:bg-free-plan/90",
  );
  return (
    <Button asChild variant={plan === "Free" ? "default" : "cta"} className={className}>
      <a href={url}>
        {label}
        <ArrowRight aria-hidden="true" />
      </a>
    </Button>
  );
}

export function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-baseline gap-1 text-lg font-bold tracking-tight">
            BEYOND <span className="font-serif text-2xl font-normal italic">SELF</span>
            <span aria-hidden="true" className="ml-1 text-xl text-primary">
              ✱
            </span>
          </Link>
          <span className="hidden text-sm text-muted-foreground sm:block">
            Become more. Live for more.
          </span>
        </div>
      </header>

      <main>
        <section
          className="px-5 pt-12 pb-12 text-center md:pt-16 md:pb-16"
          aria-labelledby="confirmation-title"
        >
          <div className="mx-auto max-w-3xl">
            <div
              aria-hidden="true"
              className="mx-auto mb-6 grid size-16 place-items-center rounded-full border border-primary/15 bg-surface text-primary"
            >
              <Check className="size-8" strokeWidth={2} />
            </div>
            <h1
              id="confirmation-title"
              className="text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              CONGRATULATIONS!
              <br />
              <span className="text-primary">YOU'RE IN!</span>
            </h1>
            <p className="mt-5 text-xl font-semibold">Your registration was successful!</p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              You've just taken the first step toward becoming a better, more capable version of
              yourself, and we're glad to have you here.
            </p>
            <div className="mx-auto mt-7 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-5 sm:flex-row sm:items-start sm:gap-4 sm:px-6 sm:text-left">
              <MailCheck aria-hidden="true" className="size-6 shrink-0 text-primary sm:mt-1" />
              <div>
                <p className="font-semibold leading-relaxed">
                  Your invitation to join Beyond Self will be sent directly to your email.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Check your inbox in the next few minutes. If you can't find it, make sure to check
                  your spam or promotions folder.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-y border-border bg-muted/40 px-5 py-12 md:py-16"
          aria-labelledby="membership-title"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="membership-title"
                className="font-serif text-4xl leading-tight italic md:text-5xl"
              >
                Before You Go, There's One More Thing...
              </h2>
              <p className="mt-5 text-lg font-semibold">You have two ways to join Beyond Self.</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Whether you want to start exploring for free or get access to more educational
                resources, the choice is entirely yours.
              </p>
              <h3 className="mt-10 text-2xl font-bold md:text-3xl">
                Compare Your Membership Options
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Not sure which one is right for you? Here's a quick breakdown of what each
                membership includes.
              </p>
            </div>

            <div className="mt-8 hidden overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] md:block">
              <table className="w-full table-fixed border-collapse text-sm">
                <caption className="sr-only">
                  Beyond Self Free and Plus membership comparison
                </caption>
                <colgroup>
                  <col className="w-[45%]" />
                  <col className="w-[27.5%]" />
                  <col className="w-[27.5%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="px-7 py-8 text-left align-bottom text-lg font-bold">
                      What's included
                    </th>
                    <th
                      scope="col"
                      className="border-x border-border bg-free-plan-surface px-5 py-8 text-center align-bottom"
                    >
                      <span className="block text-3xl font-bold text-free-plan">Free</span>
                      <span className="mt-2 block text-xl font-semibold">€0</span>
                    </th>
                    <th
                      scope="col"
                      className="border-t-4 border-t-primary bg-surface px-5 pt-5 pb-8 text-center"
                    >
                      <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-foreground">
                        RECOMMENDED
                      </span>
                      <span className="block text-3xl font-bold text-primary">Plus</span>
                      <span className="mt-2 block text-xl font-semibold">
                        €19<span className="text-sm font-normal text-muted-foreground">/month</span>
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <th scope="row" className="px-7 py-4 text-left font-semibold">
                      Monthly price
                    </th>
                    <td className="border-x border-border bg-free-plan-surface px-4 py-4 text-center font-semibold">
                      €0
                    </td>
                    <td className="bg-surface px-4 py-4 text-center font-semibold">€19/month</td>
                  </tr>
                  {features.map((feature) => (
                    <tr key={feature.name} className="border-b border-border">
                      <th scope="row" className="px-7 py-4 text-left font-medium">
                        {feature.name}
                      </th>
                      <td className="border-x border-border bg-free-plan-surface px-4 py-3">
                        <FeatureMark included={feature.free} plan="Free" />
                      </td>
                      <td className="bg-surface px-4 py-3">
                        <FeatureMark included plan="Plus" />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    <td className="border-x border-border bg-free-plan-surface p-5">
                      <MembershipButton plan="Free" />
                    </td>
                    <td className="bg-surface p-5">
                      <MembershipButton plan="Plus" />
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="mt-8 grid gap-6 md:hidden">
              {(["Free", "Plus"] as const).map((plan) => (
                <article
                  key={plan}
                  aria-label={`${plan} membership`}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-card shadow-sm",
                    plan === "Plus" ? "border-primary" : "border-border",
                  )}
                >
                  <div
                    className={cn(
                      "border-b border-border px-6 py-6",
                      plan === "Free" ? "bg-free-plan-surface" : "bg-surface",
                    )}
                  >
                    {plan === "Plus" && (
                      <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-foreground">
                        RECOMMENDED
                      </span>
                    )}
                    <h4
                      className={cn(
                        "text-3xl font-bold",
                        plan === "Free" ? "text-free-plan" : "text-primary",
                      )}
                    >
                      {plan}
                    </h4>
                    <p className="mt-2 text-xl font-semibold">
                      {plan === "Free" ? "€0" : "€19/month"}
                    </p>
                  </div>
                  <dl className="px-6">
                    <div className="flex items-center justify-between gap-4 border-b border-border py-4 text-sm">
                      <dt className="font-semibold">Monthly price</dt>
                      <dd className="shrink-0 font-semibold">
                        {plan === "Free" ? "€0" : "€19/month"}
                      </dd>
                    </div>
                    {features.map((feature) => (
                      <div
                        key={feature.name}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-4 text-sm"
                      >
                        <dt>{feature.name}</dt>
                        <dd>
                          <FeatureMark included={plan === "Plus" || feature.free} plan={plan} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="p-6">
                    <MembershipButton plan={plan} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-12 text-center md:py-16" aria-labelledby="closing-title">
          <div className="mx-auto max-w-2xl">
            <h2 id="closing-title" className="text-3xl font-bold md:text-4xl">
              So, What's It Going To Be?
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>You can start with Free and explore the community at your own pace.</p>
              <p>
                Or you can go straight for Plus and get access to the additional resources designed
                to help you take your personal development further.
              </p>
              <p>There's no wrong choice. What matters is that you actually take the next step.</p>
            </div>
            <p className="mt-7 text-xl font-bold">We'll see you inside!</p>
            <p className="mt-2 font-serif text-2xl text-primary italic">
              Become more. Live for more.
            </p>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Beyond Self. All rights reserved.
      </footer>
    </div>
  );
}
