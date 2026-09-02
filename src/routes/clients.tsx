import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { clients } from "@/data/site";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "عملاؤنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "نفخر بثقة أبرز الجهات التمويلية والمصرفية في المملكة العربية السعودية." },
      { property: "og:title", content: "عملاء الوصل الوطنية" },
      { property: "og:description", content: "شراكات موثوقة مع جهات التمويل والبنوك وشركات التأجير في السعودية." },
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
      <PageHero eyebrow="عملاؤنا" title="شركاء النجاح" text="نعتز بثقة عملائنا من الجهات التمويلية والمصرفية" />
      <Section>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((c, i) => (
            <Reveal key={c.name} delay={(i % 5) * 50} className="grid h-28 place-items-center rounded-lg border border-border bg-card p-4">
              <img src={c.img} alt={c.name} loading="lazy" className="max-h-16 w-auto object-contain" />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
