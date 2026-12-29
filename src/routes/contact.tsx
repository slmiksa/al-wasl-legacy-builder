import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { LeadForm } from "@/components/site/LeadForm";
import { company, offices } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        name: "description",
        content:
          "عنوان الشركة في جدة وأرقام التواصل والبريد الإلكتروني والواتساب لخدمة عملاء الوصل الوطنية.",
      },
      { property: "og:title", content: "تواصل مع الوصل الوطنية" },
      {
        property: "og:description",
        content: "نحن هنا للإجابة على استفساراتك عبر الهاتف والبريد والواتساب.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const channels = [
  { label: "الرقم الموحد", value: company.unified, href: `tel:${company.unified}` },
  { label: "الرقم المجاني", value: company.toll, href: `tel:${company.toll}` },
  { label: "واتساب", value: company.unified, href: company.whatsapp, external: true },
  { label: "البريد الإلكتروني", value: company.email, href: `mailto:${company.email}` },
];

function Contact() {
  return (
    <>
      <PageHero eyebrow="تواصل معنا" title="نسعد بخدمتك" text="فريقنا جاهز للرد على استفساراتك" />
      <Section>
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="mb-7 text-[1.85rem]">أرسل رسالة</h2>
            <LeadForm subject="استفسار من الموقع" />
          </div>

          <div>
            <h2 className="mb-7 text-[1.85rem]">قنوات التواصل</h2>
            <ul className="grid gap-5">
              {channels.map((c) => (
                <li key={c.label}>
                  <span className="block text-muted-foreground">{c.label}</span>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noreferrer" : undefined}
                    className="figures text-[1.35rem] leading-snug font-semibold hover:text-gold-deep"
                  >
                    <bdi dir="ltr">{c.value}</bdi>
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-[1.4rem]">المقر الرئيسي</h2>
            <p className="mt-2 text-[17px] text-muted-foreground">{company.address}</p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
              {offices.map((o) => (
                <a key={o.city} href={o.map} target="_blank" rel="noreferrer" className="text-link">
                  موقع فرع {o.city}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
