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
        aside={
          <p className="figures flex items-baseline gap-3 text-ink">
            <span className="text-[3.5rem] font-semibold leading-none text-gold">{clients.length}</span>
            <span className="text-[15px] text-muted-foreground">جهة تمويلية ومصرفية</span>
          </p>
        }
      />
      <Section>
        <Reveal as="div" className="overflow-hidden rounded-[14px] border border-line bg-card">
          <ul className="-mb-px -me-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((c) => (
              <li key={c.name} className="group flex h-40 flex-col items-center justify-center gap-4 border-b border-e border-line p-6">
                <img src={c.img} alt="" loading="lazy" className="h-12 w-auto max-w-[75%] object-contain" />
                <span className="text-[13px] text-muted-foreground transition-colors group-hover:text-gold-deep">{c.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}
