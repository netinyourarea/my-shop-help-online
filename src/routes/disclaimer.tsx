import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Service Disclaimer | My Shop Help" },
      {
        name: "description",
        content:
          "Read the boundaries of My Shop Help’s independent informational shopping guidance service.",
      },
      { property: "og:title", content: "Service Disclaimer | My Shop Help" },
      {
        property: "og:description",
        content:
          "My Shop Help is independent and cannot access retailer systems, issue refunds, or guarantee outcomes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return <LegalPage page="disclaimer" />;
}
