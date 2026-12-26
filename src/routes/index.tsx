import { createFileRoute } from "@tanstack/react-router";

import {
  Bonuses,
  Different,
  Faq,
  FinalCta,
  Footer,
  NotAll,
  Offer,
  Roadmap,
  TwoChoices,
  WhoFor,
} from "@/components/site/ClosingSections";
import { Header, Hero, Introducing, Letter, TopBar, WhatIf, WhatIs } from "@/components/site/IntroSections";
import { Modules } from "@/components/site/Modules";

const title = "Beyond Self — For men who want more out of life";
const description =
  "Become more disciplined. Build real confidence. Develop a stronger body. Find your purpose. Beyond Self is the personal-development community for men.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Letter />
        <Introducing />
        <WhatIf />
        <WhatIs />
        <Modules />
        <NotAll />
        <Different />
        <Roadmap />
        <WhoFor />
        <TwoChoices />
        <Bonuses />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
