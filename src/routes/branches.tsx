import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { SaudiMap } from "@/components/site/SaudiMap";
import { offices } from "@/data/site";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "فروعنا — جدة والرياض والدمام" },
      { name: "description", content: "فروع شركة الوصل الوطنية لتحصيل ديون جهات التمويل في جدة والرياض والدمام مع مواقعها على الخريطة." },
      { property: "og:title", content: "فروع الوصل الوطنية" },
      { property: "og:description", content: "تعرف على مواقع فروعنا في المملكة العربية السعودية." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/branches" },
    ],
    links: [{ rel: "canonical", href: "/branches" }],
  }),
  component: Branches,
});

function Branches() {
  return (
    <>
      <PageHero eyebrow="فروعنا" title="حضور في أهم مدن المملكة" text="نخدم عملاءنا عبر فروعنا في جدة والرياض والدمام" />
      <Section>
        <SaudiMap />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {offices.map((o, i) => (
            <Reveal key={o.city} delay={i * 90} className="rounded-xl border border-border bg-card p-8">
              <h2 className="text-lg text-gold">{o.city}</h2>
              <p className="mt-2 text-xs text-muted-foreground">{o.type}</p>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{o.address}</p>
              <a
                href={o.map}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-md border border-gold px-5 py-2 text-sm text-gold-deep transition-colors hover:bg-gold hover:text-primary-foreground"
              >
                عرض على الخريطة
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
