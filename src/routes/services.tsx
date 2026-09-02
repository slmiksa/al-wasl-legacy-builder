import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "التحصيل المبكر، تحصيل ديون الشركات، التحصيل عبر القنوات القانونية، التدريب، الاستشارات، وأمن المعلومات." },
      { property: "og:title", content: "خدمات الوصل الوطنية" },
      { property: "og:description", content: "حلول متكاملة لتحصيل الديون وفق ضوابط البنك المركزي السعودي." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="خدماتنا" title="حلول متكاملة لتحصيل الديون" text="نقدم خدمات احترافية تلبي احتياجات جهات التمويل والشركات والأفراد" />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 80} className="rounded-xl border border-border bg-card p-8">
              <h2 className="text-lg text-gold">{s.title}</h2>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
