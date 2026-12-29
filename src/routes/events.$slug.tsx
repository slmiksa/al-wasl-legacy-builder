import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section } from "@/components/site/ui";
import { Img, webp } from "@/components/site/Img";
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
        meta: [
          { title: "الفعالية غير متوفرة — الوصل الوطنية" },
          { name: "robots", content: "noindex" },
        ],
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
      <h1 className="text-[1.85rem]">الفعالية غير متوفرة</h1>
      <p className="mt-2 text-muted-foreground">
        ربما تغيّر رابط الفعالية. تصفّح جميع الفعاليات من الصفحة الرئيسية للأنشطة.
      </p>
      <Link to="/events" className="btn btn-gold mt-6">
        جميع الفعاليات
      </Link>
    </Section>
  );
}

function EventDetail() {
  const { event } = Route.useLoaderData();
  const cover = coverOf(event);

  return (
    <>
      <PageHero eyebrow="الأنشطة والفعاليات" title={event.title} text={event.date} />
      <Section>
        <div className={cover ? "grid gap-12 lg:grid-cols-2 lg:gap-20" : undefined}>
          {cover && (
            <Img
              src={cover}
              alt={event.title}
              eager
              sizes="(min-width: 64rem) 45vw, 100vw"
              className="h-auto w-full rounded-[1.25rem] lg:sticky lg:top-28 lg:self-start"
            />
          )}
          <div>
            {event.text && (
              <div className="max-w-[66ch] text-[17px] leading-[2.05] whitespace-pre-line">
                {event.text.replace(/\t/g, " ")}
              </div>
            )}
            <Link to="/events" className="text-link mt-8 inline-block">
              العودة إلى جميع الفعاليات
            </Link>
          </div>
        </div>

        {event.gallery.length > 0 && (
          <Gallery key={event.slug} images={event.gallery} title={event.title} />
        )}
      </Section>
    </>
  );
}

function Gallery({ images, title }: { images: string[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const step = (by: number) => setCurrent((i) => (i + by + images.length) % images.length);

  function onKeyDown(e: KeyboardEvent) {
    // RTL: the left arrow moves forward
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  }

  const control =
    "absolute grid size-12 cursor-pointer place-items-center rounded-full bg-gold-fill text-white hover:bg-gold-deep [&_svg]:size-6";

  return (
    <div className="mt-20">
      <h2 className="text-[1.85rem]">
        معرض الصور{" "}
        <span className="font-sans text-[17px] font-medium text-muted-foreground">
          ({images.length})
        </span>
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {images.map((src, i) => (
          <Button
            variant="unstyled"
            size="unstyled"
            key={src + i}
            type="button"
            onClick={() => {
              setCurrent(i);
              dialog.current?.showModal();
            }}
            className="group frame block aspect-square cursor-zoom-in"
            aria-label={`عرض الصورة ${i + 1} بحجم أكبر`}
          >
            <Img src={src} alt="" sizes="(min-width: 64rem) 20rem, 50vw" />
          </Button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={`معرض صور: ${title}`}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="photo-dialog m-auto max-h-none max-w-none bg-transparent"
      >
        <img
          src={webp(images[current] ?? "", 1600)}
          alt={`${title}، صورة ${current + 1}`}
          className="max-h-[80dvh] max-w-[94vw] rounded-lg object-contain md:max-w-[80vw]"
        />
        <div className="figures relative mt-3 h-12 text-ink" dir="rtl">
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className={`${control} start-0`}
                aria-label="الصورة السابقة"
              >
                <ChevronRight />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className={`${control} start-14`}
                aria-label="الصورة التالية"
              >
                <ChevronLeft />
              </button>
            </>
          )}
          <p aria-live="polite" className="absolute inset-x-28 text-center leading-[3rem]">
            {current + 1} / {images.length}
          </p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className={`${control} end-0`}
            aria-label="إغلاق"
          >
            <X />
          </button>
        </div>
      </dialog>
    </div>
  );
}
