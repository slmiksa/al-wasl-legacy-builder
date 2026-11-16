import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { SaudiMap } from "@/components/site/SaudiMap";
import { MapPin } from "lucide-react";
import { officeImages, offices } from "@/data/site";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "فروعنا — جدة والرياض والدمام" },
      { name: "description", content: "فروع شركة الوصل الوطنية لتحصيل ديون جهات التمويل في جدة والرياض والدمام مع مواقعها على الخريطة." },
      { property: "og:title", content: "فروع الوصل الوطنية" },
      { property: "og:description", content: "تعرف على مواقع فروعنا في المملكة العربية السعودية." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/branches" },
    ],
    links: [{ rel: "canonical", href: "/branches" }],
  }),
  component: Branches,
});

function Branches() {
  return (
    <>
      <PageHero eyebrow="فروعنا" title="حضور في أهم مدن المملكة" text="نخدم عملاءنا عبر فروعنا في جدة والرياض والدمام" />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          <SaudiMap />
          <ol className="border-t border-line">
            {offices.map((o) => (
              <Reveal as="li" key={o.city} className="border-b border-line py-7">
                <div className="flex items-center gap-3">
                  <h2 className="text-[1.35rem] text-ink">{o.city}</h2>
                  <span
                    className={
                      o.type === "رئيسي"
                        ? "rounded-full bg-gold px-3 py-0.5 text-[12.5px] font-medium text-primary-foreground"
                        : "rounded-full border border-line px-3 py-0.5 text-[12.5px] text-muted-foreground"
                    }
                  >
                    {o.type === "رئيسي" ? "المقر الرئيسي" : "فرع"}
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">{o.address}</p>
                <p className="text-[14px] leading-7 text-muted-foreground">{o.full}</p>
                <a
                  href={o.map}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-medium text-gold-deep underline-offset-4 hover:underline"
                >
                  <MapPin className="size-4" />
                  عرض على الخريطة
                </a>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {officeImages.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`من داخل مقر الوصل الوطنية ${i + 1}`}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[12px] object-cover"
            />
          ))}
        </Reveal>
      </Section>
    </>
  );
}
