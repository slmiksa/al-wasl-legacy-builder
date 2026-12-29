import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { ClientGrid } from "@/components/site/blocks";
import { Count } from "@/components/site/motion";
import { clients } from "@/data/site";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "عملاؤنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        name: "description",
        content: "نفخر بثقة أبرز الجهات التمويلية والمصرفية في المملكة العربية السعودية.",
      },
      { property: "og:title", content: "عملاء الوصل الوطنية" },
      {
        property: "og:description",
        content: "شراكات موثوقة مع جهات التمويل والبنوك وشركات التأجير في السعودية.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/clients" },
    ],
    links: [{ rel: "canonical", href: "/clients" }],
  }),
  component: Clients,
});

function Clients() {
  return (
    <>
      <PageHero
        eyebrow="عملاؤنا"
        title="شركاء النجاح"
        text="نعتز بثقة عملائنا من الجهات التمويلية والمصرفية"
      />
      <Section>
        <p className="mb-14 flex items-baseline justify-center gap-4 text-[clamp(1.3rem,2.4vw,2rem)]">
          <span className="display text-[clamp(4rem,9vw,8rem)] leading-none font-semibold text-gold">
            <Count value={String(clients.length)} />
          </span>
          عميلًا
        </p>
        <ClientGrid />
      </Section>
    </>
  );
}
