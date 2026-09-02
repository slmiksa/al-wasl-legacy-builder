import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { company } from "@/data/site";

export const Route = createFileRoute("/complaints")({
  head: () => ({
    meta: [
      { title: "الشكاوى — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "قدم شكواك لشركة الوصل الوطنية وسيتم التعامل معها وفق ضوابط البنك المركزي السعودي." },
      { property: "og:title", content: "تقديم شكوى" },
      { property: "og:description", content: "نموذج تقديم الشكاوى لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/complaints" },
    ],
    links: [{ rel: "canonical", href: "/complaints" }],
  }),
  component: Complaints,
});

function Complaints() {
  return (
    <>
      <PageHero eyebrow="الشكاوى" title="صوتك يهمنا" text="نلتزم بدراسة كل شكوى والرد عليها في أسرع وقت" />
      <Section>
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_0.8fr]">
          <LeadForm subject="شكوى" />
          <div className="rounded-xl border border-border bg-secondary p-7 text-sm leading-8 text-muted-foreground">
            <p>يمكنك أيضًا التواصل معنا عبر:</p>
            <p className="mt-4">
              البريد: <a className="text-gold-deep" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p className="mt-2">
              الهاتف: <a className="text-gold-deep" href={`tel:${company.phone}`}>{company.phone}</a>
            </p>
            <p className="mt-2">
              الرقم المجاني: <a className="text-gold-deep" href={`tel:${company.tollFree}`}>{company.tollFree}</a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
