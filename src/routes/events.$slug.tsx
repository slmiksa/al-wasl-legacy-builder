import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { getEvent } from "@/data/events";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const event = getEvent(params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "الفعالية غير متوفرة — الوصل الوطنية" }, { name: "robots", content: "noindex" }],
      };
    }
    const { event } = loaderData;
    const desc = (event.text || event.title).slice(0, 155);
    return {
      meta: [
        { title: `${event.title} — الوصل الوطنية` },
        { name: "description", content: desc },
        { property: "og:title", content: event.title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: EventNotFound,
  component: EventDetail,
});

function EventNotFound() {
  return (
    <Section>
      <div className="py-20 text-center">
        <h1 className="text-xl text-gold">الفعالية غير متوفرة</h1>
        <Link to="/events" className="mt-6 inline-block text-sm text-gold">
          العودة إلى الأنشطة والفعاليات
        </Link>
      </div>
    </Section>
  );
}

function EventDetail() {
  const { event } = Route.useLoaderData();

  return (
    <>
      <PageHero eyebrow={event.date || "الأنشطة والفعاليات"} title={event.title} />
      <Section>
        <div className="mx-auto max-w-4xl">
          <img
            src={event.cover}
            alt={event.title}
            className="max-h-[520px] w-full soft-card object-cover"
            loading="eager"
          />
          {event.text && (
            <div className="mt-8 whitespace-pre-line text-sm leading-9 text-muted-foreground">
              {event.text}
            </div>
          )}
        </div>

        {event.gallery.length > 0 && (
          <>
            <h2 className="mt-14 text-center text-lg text-gold">معرض الصور</h2>
            <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {event.gallery.map((g, i) => (
                <Reveal key={g + i} delay={(i % 4) * 60}>
                  <img
                    src={g}
                    alt={`${event.title} - صورة ${i + 1}`}
                    loading="lazy"
                    className="h-52 w-full soft-card object-cover"
                  />
                </Reveal>
              ))}
            </div>
          </>
        )}

        <div className="mt-12 text-center">
          <Link to="/events" className="text-sm font-semibold text-gold">
            ← العودة إلى جميع الفعاليات
          </Link>
        </div>
      </Section>
    </>
  );
}
