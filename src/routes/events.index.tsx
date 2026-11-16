import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandFrame, PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { CalendarDays } from "lucide-react";
import { coverOf, eventItems } from "@/data/events";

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
  const [first, ...rest] = eventItems;

  return (
    <>
      <PageHero eyebrow="الأنشطة والفعاليات" title="لحظات من مسيرتنا" text="فعاليات ومشاركات فريق الوصل الوطنية" />
      <Section>
        {first && (
          <Reveal>
            <Link
              to="/events/$slug"
              params={{ slug: first.slug }}
              className="group soft-card card-link grid overflow-hidden md:grid-cols-[1.1fr_1fr]"
            >
              <div className="overflow-hidden">
                {coverOf(first) ? (
                  <img
                    src={coverOf(first) ?? undefined}
                    alt={first.title}
                    className="aspect-[4/3] size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] md:aspect-auto md:max-h-[460px]"
                  />
                ) : (
                  <BrandFrame className="aspect-[4/3] size-full" />
                )}
              </div>
              <div className="flex flex-col justify-center p-7 md:p-12">
                {first.date && (
                  <p className="figures flex items-center gap-2 text-[13.5px] text-gold-deep">
                    <CalendarDays className="size-4" />
                    {first.date}
                  </p>
                )}
                <h2 className="mt-3 text-[1.5rem] leading-[1.6] text-ink md:text-[1.85rem]">{first.title}</h2>
                {first.text && (
                  <p className="mt-4 line-clamp-4 text-[15.5px] leading-9 text-muted-foreground">{first.text}</p>
                )}
                <span className="mt-6 text-[14.5px] font-medium text-gold-deep underline-offset-4 group-hover:underline">
                  تفاصيل الفعالية
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((e) => (
            <Reveal key={e.slug} as="article">
              <Link to="/events/$slug" params={{ slug: e.slug }} className="group flex h-full flex-col">
                <div className="overflow-hidden rounded-[12px] bg-paper">
                  {coverOf(e) ? (
                    <img
                      src={coverOf(e) ?? undefined}
                      alt={e.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <BrandFrame className="aspect-[4/3] w-full" />
                  )}
                </div>
                {e.date && <p className="figures mt-4 text-[13px] text-gold-deep">{e.date}</p>}
                <h2 className="mt-1.5 text-[1.05rem] leading-[1.75] text-ink transition-colors group-hover:text-gold-deep">
                  {e.title}
                </h2>
                {e.text && (
                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-7 text-muted-foreground">{e.text}</p>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
