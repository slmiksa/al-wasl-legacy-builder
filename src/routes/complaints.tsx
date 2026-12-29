import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { company, policyNav } from "@/data/site";

export const Route = createFileRoute("/complaints")({
  head: () => ({
    meta: [
      { title: "الشكاوى — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        name: "description",
        content:
          "قدم شكواك لشركة الوصل الوطنية وسيتم التعامل معها وفق ضوابط البنك المركزي السعودي.",
      },
      { property: "og:title", content: "تقديم شكوى" },
      {
        property: "og:description",
        content: "نموذج تقديم الشكاوى لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل.",
      },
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
      <PageHero
        eyebrow="الشكاوى"
        title="صوتك يهمنا"
        text="نلتزم بدراسة كل شكوى والرد عليها في أسرع وقت"
      />
      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="mb-7 text-[1.85rem]">تقديم شكوى</h2>
            <LeadForm subject="شكوى" submitLabel="إرسال الشكوى" />
          </div>
          <aside>
            <h2 className="text-[1.4rem]">يمكنك أيضًا التواصل معنا عبر:</h2>
            <ul className="figures mt-4 grid gap-2 text-[1.2rem] font-semibold">
              <li>
                <a className="hover:text-gold-deep" href={`mailto:${company.email}`}>
                  <bdi dir="ltr">{company.email}</bdi>
                </a>
              </li>
              <li>
                <a className="hover:text-gold-deep" href={`tel:${company.unified}`}>
                  <bdi dir="ltr">{company.unified}</bdi>
                </a>
              </li>
              <li>
                <a className="hover:text-gold-deep" href={`tel:${company.toll}`}>
                  <bdi dir="ltr">{company.toll}</bdi>{" "}
                  <span className="text-[15px] font-medium text-muted-foreground">
                    الرقم المجاني
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-12 rounded-lg bg-paper p-7">
              <h2 className="text-[1.4rem]">حقوقك كعميل</h2>
              <p className="mt-2 text-muted-foreground">
                نتعامل مع الشكاوى وفق ضوابط البنك المركزي السعودي. اطّلع على الوثائق التي تنظّم
                عملنا:
              </p>
              <ul className="mt-4 grid gap-3">
                {policyNav.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="text-link">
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
