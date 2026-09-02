import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { company, offices } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "عنوان الشركة في جدة وأرقام التواصل والبريد الإلكتروني والواتساب لخدمة عملاء الوصل الوطنية." },
      { property: "og:title", content: "تواصل مع الوصل الوطنية" },
      { property: "og:description", content: "نحن هنا للإجابة على استفساراتك عبر الهاتف والبريد والواتساب." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="تواصل معنا" title="نسعد بخدمتك" text="فريقنا جاهز للرد على استفساراتك" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <LeadForm subject="استفسار من الموقع" />
          <div className="grid gap-4">
            <div className="rounded-xl border border-border bg-card p-7 text-sm leading-8 text-muted-foreground">
              <h2 className="text-base text-gold">المقر الرئيسي</h2>
              <p className="mt-3">{company.address}</p>
              <p className="mt-3">
                البريد: <a className="text-gold-deep" href={`mailto:${company.email}`}>{company.email}</a>
              </p>
              <p>
                الهاتف: <a className="text-gold-deep" href={`tel:${company.phone}`}>{company.phone}</a>
              </p>
              <p>
                الرقم المجاني: <a className="text-gold-deep" href={`tel:${company.tollFree}`}>{company.tollFree}</a>
              </p>
              <p>
                واتساب:{" "}
                <a className="text-gold-deep" href={company.whatsapp} target="_blank" rel="noreferrer">
                  {company.phone}
                </a>
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {offices.map((o) => (
                <a
                  key={o.city}
                  href={o.map}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-border bg-secondary p-4 text-center text-sm text-ink transition-colors hover:border-gold"
                >
                  {o.city}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
