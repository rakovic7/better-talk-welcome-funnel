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
      <section className="space-y-4 bg-white px-5 pt-[250px] pb-10">
        <p>
          Email Communications
        </p>
        <p>
          By submitting your email address, you agree to receive emails from Ivan and Beyond Self, including community updates, educational content, announcements, and occasional promotional messages. You can unsubscribe at any time using the link included in our emails. For more information about how we collect and use your data, please read our [Privacy Policy].
        </p>
        <p>
          Personal Development & Results Disclaimer
        </p>
        <p>
          The content, resources, and information provided by Beyond Self are intended for educational and informational purposes only. Personal development is an individual journey, and results will vary depending on your circumstances, effort, consistency, experience, and other factors. We do not guarantee specific outcomes or results. Examples, experiences, and recommendations shared through our platform should not be interpreted as promises of what you will achieve. Your progress and decisions remain your own responsibility.
        </p>
        <p>
          Health & Professional Advice Disclaimer
        </p>
        <p>
          Information relating to fitness, nutrition, mental well-being, relationships, and personal development is provided for general educational purposes only. It is not a substitute for professional medical, psychological, nutritional, or other qualified advice. Always seek guidance from an appropriately qualified professional when necessary.
        </p>
        <p>
          Third-Party Platform Disclaimer
        </p>
        <p>
          Beyond Self is an independent community and is not affiliated with, endorsed by, sponsored by, or officially connected to Meta, Facebook, Instagram, TikTok, or any other third-party social media platform.
        </p>
        <p>
          What's Next?
        </p>
        <p>
          After submitting your information, you'll be redirected to the next page, where you can choose between our Free and Plus memberships. You can review both options and decide which one is right for you.
        </p>
        <p>
          Beyond Self — Become more. Live for more.
        </p>
      </section>
    </div>
  );
}
