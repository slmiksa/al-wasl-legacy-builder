import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionTitle } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { jobs, whyJoin } from "@/data/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "الوظائف — انضم إلى فريق الوصل الوطنية" },
      {
        name: "description",
        content:
          "فرص وظيفية في شركة الوصل الوطنية لتحصيل ديون جهات التمويل: محصل ديون، محاسب عام، دعم تقني.",
      },
      { property: "og:title", content: "الوظائف في الوصل الوطنية" },
      {
        property: "og:description",
        content: "قدم سيرتك الذاتية وانضم إلى فريقنا في جدة والرياض والدمام.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: Careers,
});

function Careers() {
  return (
    <>
      <PageHero
        eyebrow="الوظائف"
        title="انضم إلى فريقنا"
        text="نبحث دائمًا عن الكفاءات السعودية الطموحة"
      />
      <Section>
        <SectionTitle title="الوظائف المتاحة حاليًا" />
        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {jobs.map((j) => (
            <article
              key={j.title}
              className="lift flex flex-col items-start rounded-[1.25rem] bg-paper p-8"
            >
              <h3 className="text-[1.6rem]">{j.title}</h3>
              <p className="font-semibold text-gold-deep">{j.city}</p>
              <p className="mt-3 mb-6 text-muted-foreground">{j.text}</p>
              <a href="#apply" className="btn btn-line mt-auto">
                قدّم على الوظيفة
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section gold className="md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionTitle title="لماذا تنضم إلى الوصل الوطنية؟" />
          <ul className="display grid gap-x-10 gap-y-4 text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium sm:grid-cols-2">
            {whyJoin.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="apply">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionTitle
            className="lg:sticky lg:top-32 lg:self-start"
            title="أرسل سيرتك الذاتية"
            text="اذكر الوظيفة التي تتقدم لها في عنوان الرسالة، وأرفق سيرتك الذاتية بصيغة PDF أو Word."
          />
          <LeadForm withCv subject="طلب توظيف" submitLabel="إرسال الطلب" />
        </div>
      </Section>
    </>
  );
}
