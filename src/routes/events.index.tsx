import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { eventItems } from "@/data/events";

export const Route = createFileRoute("/events/")({
  head: () => ({
    meta: [
      { title: "الأنشطة والفعاليات — الوصل الوطنية" },
      {
        name: "description",
        content:
          "أنشطة وفعاليات شركة الوصل الوطنية لتحصيل ديون جهات التمويل ومشاركاتها المجتمعية والمهنية.",
      },
      { property: "og:title", content: "الأنشطة والفعاليات — الوصل الوطنية" },
      { property: "og:description", content: "تابع آخر الفعاليات والمشاركات الخاصة بالشركة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsIndex,
});

function EventsIndex() {
  return (
    <>
      <PageHero
        eyebrow="الأنشطة والفعاليات"
        title="لحظات من مسيرتنا"
        text="فعاليات ومشاركات فريق الوصل الوطنية"
      />
      <Section>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {eventItems.map((e, i) => (
            <Reveal key={e.slug} delay={(i % 3) * 80}>
              <Link
                to="/events/$slug"
                params={{ slug: e.slug }}
                className="group flex h-full flex-col overflow-hidden soft-card transition-transform hover:-translate-y-1"
              >
                <img
                  src={e.cover}
                  alt={e.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  {e.date && <p className="text-xs text-muted-foreground">{e.date}</p>}
                  <h2 className="mt-2 text-base leading-8 text-gold">{e.title}</h2>
                  {e.text && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground">
                      {e.text}
                    </p>
                  )}
                  <span className="mt-5 text-xs font-semibold text-gold">اقرأ المزيد ←</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
