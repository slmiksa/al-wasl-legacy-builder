import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { company, policyNav } from "@/data/site";

export const Route = createFileRoute("/complaints")({
  head: () => ({
    meta: [
      { title: "الشكاوى — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "قدم شكواك لشركة الوصل الوطنية وسيتم التعامل معها وفق ضوابط البنك المركزي السعودي." },
      { property: "og:title", content: "تقديم شكوى" },
      { property: "og:description", content: "نموذج تقديم الشكاوى لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل." },
      { name: "twitter:card", content: "summary_large_image" },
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
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <h2 className="mb-6 text-[1.25rem] text-ink">تقديم شكوى</h2>
            <LeadForm subject="شكوى" submitLabel="إرسال الشكوى" />
          </div>
          <aside className="grid content-start gap-6">
            <div className="soft-card p-6 md:p-7">
              <h2 className="text-[1.05rem] text-ink">يمكنك أيضًا التواصل معنا عبر:</h2>
              <ul className="figures mt-5 grid gap-4 text-[15px]">
                <li className="flex items-center gap-3">
                  <Mail className="size-4 text-gold" />
                  <a className="text-ink-soft hover:text-gold-deep" href={`mailto:${company.email}`} dir="ltr">
                    {company.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 text-gold" />
                  <a className="text-ink-soft hover:text-gold-deep" href={`tel:${company.unified}`} dir="ltr">
                    {company.unified}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-4 text-gold" />
                  <a className="text-ink-soft hover:text-gold-deep" href={`tel:${company.toll}`}>
                    <span dir="ltr">{company.toll}</span>
                    <span className="ms-2 text-[13px] text-muted-foreground">الرقم المجاني</span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-[14px] border border-gold/25 bg-accent/60 p-6 md:p-7">
              <h2 className="flex items-center gap-2 text-[1.05rem] text-ink">
                <ShieldCheck className="size-5 text-gold" />
                حقوقك كعميل
              </h2>
              <p className="mt-3 text-[14.5px] leading-8 text-muted-foreground">
                نتعامل مع الشكاوى وفق ضوابط البنك المركزي السعودي. اطّلع على الوثائق التي تنظّم عملنا:
              </p>
              <ul className="mt-4 grid gap-2.5 text-[14.5px]">
                {policyNav.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="text-gold-deep underline-offset-4 hover:underline">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
