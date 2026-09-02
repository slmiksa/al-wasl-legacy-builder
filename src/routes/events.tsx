import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { events, eventGallery } from "@/data/site";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "الأنشطة والفعاليات — الوصل الوطنية" },
      { name: "description", content: "أنشطة وفعاليات شركة الوصل الوطنية لتحصيل ديون جهات التمويل ومشاركاتها المجتمعية والمهنية." },
      { property: "og:title", content: "أنشطة وفعاليات الوصل الوطنية" },
      { property: "og:description", content: "تابع آخر الفعاليات والمشاركات الخاصة بالشركة." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: Events,
});

function Events() {
  const list = events as Array<{ img?: string; title?: string; date?: string; text?: string }>;
  const gallery = eventGallery as Array<any>;

  return (
    <>
      <PageHero eyebrow="الأنشطة والفعاليات" title="لحظات من مسيرتنا" text="فعاليات ومشاركات فريق الوصل الوطنية" />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {list.map((e, i) => (
            <Reveal key={i} delay={(i % 2) * 80} className="overflow-hidden rounded-xl border border-border bg-card">
              {e.img && <img src={e.img} alt={e.title ?? "فعالية"} loading="lazy" className="h-56 w-full object-cover" />}
              <div className="p-7">
                {e.title && <h2 className="text-base text-gold">{e.title}</h2>}
                {e.date && <p className="mt-1 text-xs text-muted-foreground">{e.date}</p>}
                {e.text && <p className="mt-3 text-sm leading-8 text-muted-foreground">{e.text}</p>}
              </div>
            </Reveal>
          ))}
        </div>

        {gallery.length > 0 && (
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal key={i} delay={(i % 4) * 60}>
                <img
                  src={typeof g === "string" ? g : g.img}
                  alt={typeof g === "string" ? "صورة من فعاليات الوصل الوطنية" : (g.alt ?? "صورة من فعاليات الوصل الوطنية")}
                  loading="lazy"
                  className="h-44 w-full rounded-lg border border-border object-cover"
                />
              </Reveal>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
