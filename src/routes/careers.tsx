import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionTitle } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { LeadForm } from "@/components/site/LeadForm";
import { jobs, whyJoin } from "@/data/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "الوظائف — انضم إلى فريق الوصل الوطنية" },
      { name: "description", content: "فرص وظيفية في شركة الوصل الوطنية لتحصيل ديون جهات التمويل: محصل ديون، محاسب عام، دعم تقني." },
      { property: "og:title", content: "الوظائف في الوصل الوطنية" },
      { property: "og:description", content: "قدم سيرتك الذاتية وانضم إلى فريقنا في جدة والرياض والدمام." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

function Careers() {
  const list = jobs as Array<{ title?: string; text?: string }>;
  const reasons = whyJoin as Array<string | { title?: string; text?: string }>;

  return (
    <>
      <PageHero eyebrow="الوظائف" title="انضم إلى فريقنا" text="نبحث دائمًا عن الكفاءات السعودية الطموحة" />
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {list.map((j, i) => (
            <Reveal key={i} delay={i * 80} className="rounded-xl border border-border bg-card p-8">
              <h2 className="text-base text-gold">{j.title}</h2>
              {j.text && <p className="mt-3 text-sm leading-8 text-muted-foreground">{j.text}</p>}
            </Reveal>
          ))}
        </div>

        {reasons.length > 0 && (
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={i} delay={(i % 2) * 70} className="rounded-lg border border-border bg-secondary p-5 text-sm leading-8 text-muted-foreground">
                {typeof r === "string" ? r : `${r.title ?? ""} ${r.text ?? ""}`.trim()}
              </Reveal>
            ))}
          </ul>
        )}
      </Section>

      <Section muted>
        <SectionTitle kicker="التقديم" title="أرسل سيرتك الذاتية" center />
        <div className="mx-auto mt-10 max-w-2xl">
          <LeadForm withCv subject="طلب توظيف" />
        </div>
      </Section>
    </>
  );
}
