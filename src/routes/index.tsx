import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/resolvedesk/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "My Shop Help | Phone Help for Online Shopping Problems" },
      {
        name: "description",
        content:
          "Talk to a real person about missing parcels, pending refunds, billing questions and account trouble with any online store.",
      },
      { property: "og:title", content: "My Shop Help | Phone Help for Online Shopping Problems" },
      {
        property: "og:description",
        content:
          "Understand your shopping concern, organize useful information, and prepare for what comes next.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
