import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LovePage } from "@/components/love";
import { PhoneGate } from "@/components/phone-gate";
import { PasswordGate } from "@/components/password-gate";
import { getSurprise } from "@/lib/gate.functions";

export const Route = createFileRoute("/")({
  loader: () => getSurprise(),
  head: () => ({
    meta: [
      { title: "A Little Surprise" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow, noarchive" },
      { property: "og:title", content: "A Little Surprise" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SurprisePage,
});

function SurprisePage() {
  const data = Route.useLoaderData();
  const [unlockedContent, setUnlockedContent] = useState<typeof data.content>(null);
  const content = unlockedContent ?? data.content;
  return <PhoneGate>{content ? <LovePage content={content} /> : <PasswordGate hint={data.hint} onUnlocked={setUnlockedContent} />}</PhoneGate>;
}
