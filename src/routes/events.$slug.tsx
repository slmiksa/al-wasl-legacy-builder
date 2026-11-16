import { Button } from "@/components/ui/button";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, X } from "lucide-react";
import { BrandFrame, PageHero, Section } from "@/components/site/ui";
import { coverOf, getEvent } from "@/data/events";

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
        <h1 className="text-xl text-ink">الفعالية غير متوفرة</h1>
        <p className="mt-2 text-[15px] text-muted-foreground">ربما تغيّر رابط الفعالية. تصفّح جميع الفعاليات من الصفحة الرئيسية للأنشطة.</p>
        <Link
          to="/events"
          className="mt-6 inline-flex rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-gold-deep"
        >
          جميع الفعاليات
        </Link>
      </div>
    </Section>
  );
}

function EventDetail() {
  const { event } = Route.useLoaderData();
  const [open, setOpen] = useState<number | null>(null);
  const images = event.gallery;

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // RTL: the left arrow moves forward
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, images.length]);

  return (
    <>
      <PageHero eyebrow="الأنشطة والفعاليات" title={event.title} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {coverOf(event) ? (
            <img
              src={coverOf(event) ?? undefined}
              alt={event.title}
              className="max-h-[620px] w-full rounded-[14px] object-cover"
              loading="eager"
            />
          ) : (
            <BrandFrame className="aspect-[4/3] w-full rounded-[14px]" />
          )}
          <div>
            {event.date && (
              <p className="figures flex items-center gap-2 text-[14px] text-gold-deep">
                <CalendarDays className="size-4" />
                {event.date}
              </p>
            )}
            {event.text && (
              <div className="mt-4 whitespace-pre-line text-[15.5px] leading-9 text-ink-soft">{event.text.replace(/\t/g, " ")}</div>
            )}
            <Link
              to="/events"
              className="mt-8 inline-flex items-center gap-2 text-[14.5px] font-medium text-gold-deep underline-offset-4 hover:underline"
            >
              <ArrowRight className="size-4" />
              العودة إلى جميع الفعاليات
            </Link>
          </div>
        </div>

        {images.length > 0 && (
          <div className="mt-16 border-t border-line pt-10">
            <h2 className="text-[1.25rem] text-ink">
              معرض الصور <span className="figures text-[15px] font-normal text-muted-foreground">({images.length})</span>
            </h2>
            <div className="mt-7 columns-2 gap-3 md:columns-3 lg:columns-4">
              {images.map((g, i) => (
                <Button variant="unstyled" size="unstyled"
                  key={g + i}
                  type="button"
                  onClick={() => setOpen(i)}
                  className="mb-3 block w-full overflow-hidden rounded-[10px] bg-paper"
                  aria-label={`عرض الصورة ${i + 1} بحجم أكبر`}
                >
                  <img
                    src={g}
                    alt={`${event.title} - صورة ${i + 1}`}
                    loading="lazy"
                    className="w-full transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Button>
              ))}
            </div>
          </div>
        )}
      </Section>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="عارض الصور"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/92 p-4"
          onClick={() => setOpen(null)}
        >
          <img
            src={images[open]}
            alt={`${event.title} - صورة ${open + 1}`}
            className="max-h-[86vh] max-w-full rounded-[10px] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <Button variant="unstyled" size="unstyled"
            type="button"
            onClick={() => setOpen(null)}
            className="absolute end-5 top-5 grid size-11 place-items-center rounded-full bg-on-dark/10 text-on-dark hover:bg-on-dark/20"
            aria-label="إغلاق"
          >
            <X className="size-5" />
          </Button>
          <p className="figures absolute bottom-5 left-1/2 -translate-x-1/2 text-[13px] text-on-dark/70">
            {open + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
