import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Scene, Section } from "@/components/site/ui";
import { EventCard } from "@/components/site/blocks";
import { cardPhotoOf, eventItems } from "@/data/events";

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
  const photo = first && cardPhotoOf(first);

  return (
    <>
      <PageHero
        eyebrow="الأنشطة والفعاليات"
        title="لحظات من مسيرتنا"
        text="فعاليات ومشاركات فريق الوصل الوطنية"
      />
      <Section>
        {first && (
          <Link
            to="/events/$slug"
            params={{ slug: first.slug }}
            className="group grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16"
          >
            {photo && <Scene src={photo} alt="" eager />}
            <div>
              <p className="font-semibold text-gold-deep">{first.date}</p>
              <h2 className="mt-2 text-[clamp(2rem,3.7vw,3.4rem)] leading-[1.35]">{first.title}</h2>
              <p className="mt-4 line-clamp-4 text-[18px] text-muted-foreground">{first.text}</p>
              <span className="btn btn-gold mt-7">تفاصيل الفعالية</span>
            </div>
          </Link>
        )}

        <ul className="mt-24 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((e, i) => (
            <li key={e.slug} className="lift">
              <EventCard event={e} index={i} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
