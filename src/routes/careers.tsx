import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionTitle } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { LeadForm } from "@/components/site/LeadForm";
import { Check, MapPin } from "lucide-react";
import { jobs, whyJoin } from "@/data/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "الوظائف — انضم إلى فريق الوصل الوطنية" },
      { name: "description", content: "فرص وظيفية في شركة الوصل الوطنية لتحصيل ديون جهات التمويل: محصل ديون، محاسب عام، دعم تقني." },
      { property: "og:title", content: "الوظائف في الوصل الوطنية" },
      { property: "og:description", content: "قدم سيرتك الذاتية وانضم إلى فريقنا في جدة والرياض والدمام." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

function Careers() {
  const list = jobs as Array<{ title?: string; text?: string; city?: string }>;
  const reasons = whyJoin as Array<string | { title?: string; text?: string }>;

  return (
    <>
      <PageHero eyebrow="الوظائف" title="انضم إلى فريقنا" text="نبحث دائمًا عن الكفاءات السعودية الطموحة" />
      <Section>
        <SectionTitle kicker="فرص العمل" title="الوظائف المتاحة حاليًا" />
        <div className="mt-10 border-t border-line">
          {list.map((j, i) => (
            <Reveal
              key={i}
              as="article"
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[14rem_1fr_auto] md:items-start md:gap-10"
            >
              <div>
                <h2 className="text-[1.2rem] text-ink">{j.title}</h2>
                {j.city && (
                  <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-muted-foreground">
                    <MapPin className="size-3.5 text-gold" />
                    {j.city}
                  </p>
                )}
              </div>
              {j.text && <p className="max-w-[68ch] text-[15px] leading-9 text-muted-foreground">{j.text}</p>}
              <a
                href="#apply"
                className="justify-self-start whitespace-nowrap rounded-full border border-gold/40 px-5 py-2 text-[14px] font-medium text-gold-deep transition-colors hover:bg-gold hover:text-primary-foreground"
              >
                قدّم على الوظيفة
              </a>
            </Reveal>
          ))}
        </div>

        {reasons.length > 0 && (
          <Reveal className="mt-16 rounded-[18px] bg-paper p-7 md:p-10">
            <h2 className="text-[1.25rem] text-ink">لماذا تنضم إلى الوصل الوطنية؟</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r, i) => (
                <li key={i} className="flex items-center gap-3 text-[15.5px] text-ink-soft">
                  <Check className="size-4 shrink-0 text-gold" />
                  {typeof r === "string" ? r : `${r.title ?? ""} ${r.text ?? ""}`.trim()}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </Section>

      <Section muted id="apply">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionTitle
            kicker="التقديم"
            className="self-start lg:sticky lg:top-28"
            title="أرسل سيرتك الذاتية"
            text="اذكر الوظيفة التي تتقدم لها في عنوان الرسالة، وأرفق سيرتك الذاتية بصيغة PDF أو Word."
          />
          <LeadForm withCv subject="طلب توظيف" submitLabel="إرسال الطلب" />
        </div>
      </Section>
    </>
  );
}
