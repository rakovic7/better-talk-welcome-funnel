import { createFileRoute } from "@tanstack/react-router";
import { ThankYouPage } from "@/components/landing/ThankYou";

const title = "Welcome to Beyond Self — Choose Your Membership";
const description =
  "Your next step with Beyond Self: compare Free and Plus membership and choose how you want to join the community.";

export const Route = createFileRoute("/thank-you")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ThankYouPage,
});
