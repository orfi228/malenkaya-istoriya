import { createFileRoute } from "@tanstack/react-router";
import { Journey } from "@/components/journey/Journey";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Маленькая история для тебя" },
      { name: "description", content: "Несколько маленьких сюрпризов, приготовленных специально для тебя ♡" },
      { property: "og:title", content: "Маленькая история для тебя" },
      { property: "og:description", content: "Несколько маленьких сюрпризов, приготовленных специально для тебя ♡" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Journey />;
}
