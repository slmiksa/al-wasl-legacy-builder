import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, offices } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "عنوان الشركة في جدة وأرقام التواصل والبريد الإلكتروني والواتساب لخدمة عملاء الوصل الوطنية." },
      { property: "og:title", content: "تواصل مع الوصل الوطنية" },
      { property: "og:description", content: "نحن هنا للإجابة على استفساراتك عبر الهاتف والبريد والواتساب." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const channels = [
    { icon: Phone, label: "الرقم الموحد", value: company.unified, href: `tel:${company.unified}`, ltr: true },
    { icon: Phone, label: "الرقم المجاني", value: company.toll, href: `tel:${company.toll}`, ltr: true },
    { icon: MessageCircle, label: "واتساب", value: company.unified, href: company.whatsapp, ltr: true, external: true },
    { icon: Mail, label: "البريد الإلكتروني", value: company.email, href: `mailto:${company.email}`, ltr: true },
  ];

  return (
    <>
      <PageHero eyebrow="تواصل معنا" title="نسعد بخدمتك" text="فريقنا جاهز للرد على استفساراتك" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <h2 className="mb-6 text-[1.25rem] text-ink">أرسل رسالة</h2>
            <LeadForm subject="استفسار من الموقع" />
          </div>

          <div className="grid content-start gap-6">
            <div>
              <h2 className="mb-6 text-[1.25rem] text-ink">قنوات التواصل</h2>
              <ul className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
                {channels.map((c) => (
                  <li key={c.label} className="bg-card">
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noreferrer" : undefined}
                      className="flex items-center gap-4 p-5 transition-colors hover:bg-paper"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-gold-deep">
                        <c.icon className="size-4" />
                      </span>
                      <span>
                        <span className="block text-[13px] text-muted-foreground">{c.label}</span>
                        <span className="figures block text-[15.5px] font-medium text-ink" dir={c.ltr ? "ltr" : undefined}>
                          {c.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="soft-card p-6">
              <h2 className="flex items-center gap-2 text-[15px] text-gold-deep">
                <MapPin className="size-4" />
                المقر الرئيسي
              </h2>
              <p className="mt-3 text-[15px] leading-8 text-ink-soft">{company.address}</p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                {offices.map((o) => (
                  <a
                    key={o.city}
                    href={o.map}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line px-4 py-1.5 text-[14px] text-ink transition-colors hover:border-gold hover:text-gold-deep"
                  >
                    موقع فرع {o.city}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
