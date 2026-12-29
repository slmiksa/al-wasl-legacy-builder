import { Link } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Crescent, GoldMark, type Part } from "./Mark";
import { useStep } from "./motion";
import { Cut } from "./Img";
import { clients, strategy } from "@/data/site";
import { cardPhotoOf, type EventItem } from "@/data/events";
import { cn } from "@/lib/utils";

/**
 * Vision, mission and goals told by the mark itself: it stays in view, and the
 * crescent belonging to the part being read comes forward.
 */
export function StrategyStory() {
  const [step, refFor] = useStep(3);
  const parts = [
    { title: "رؤيتنا", body: <p>{strategy.vision}</p> },
    { title: "رسالتنا", body: <p>{strategy.mission}</p> },
    {
      title: "أهدافنا",
      body: (
        <ul className="grid gap-3">
          {strategy.goals.map((g) => (
            <li key={g} className="flex items-center gap-4">
              <Crescent part={0} className="size-5 shrink-0 text-gold" />
              {g}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section className="overflow-x-clip bg-paper">
      <div className="shell pt-20 md:pt-36">
        <h2 className="text-[clamp(2rem,3.7vw,3.4rem)] leading-[1.35]">
          التوجه الاستراتيجي والثقافي
        </h2>
        <p className="mt-4 max-w-[62ch] text-[18px] text-ink-soft">{strategy.intro}</p>
      </div>
      <div className="shell grid pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-0">
        <div>
          {parts.map((p, i) => (
            <article
              key={p.title}
              ref={refFor(i)}
              className={cn(
                "pt-14 transition-opacity duration-500 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:pt-0",
                step !== i && "lg:opacity-40",
              )}
            >
              <Crescent part={i as Part} className="mb-4 size-14 text-gold lg:hidden" />
              <h3 className="text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.3] text-gold-deep">
                {p.title}
              </h3>
              <div className="mt-4 max-w-[34ch] text-[20px] leading-[1.9] md:text-[24px]">
                {p.body}
              </div>
            </article>
          ))}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-20 grid h-[calc(100vh-5rem)] place-items-center">
            <GoldMark active={step as Part} className="w-full max-w-[42rem]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoTile({ client, className }: { client: (typeof clients)[number]; className?: string }) {
  return (
    <div
      className={cn(
        "grid aspect-[2/1] place-items-center overflow-hidden rounded-[1.25rem] border border-line bg-white",
        className,
      )}
    >
      <Cut src={client.img} alt={client.name} className="w-full" />
    </div>
  );
}

/** Two rows of client logos drifting past each other. */
export function ClientMarquee() {
  const half = Math.ceil(clients.length / 2);
  return (
    <div className="grid gap-4 overflow-hidden md:gap-5">
      {[clients.slice(0, half), clients.slice(half)].map((row, r) => (
        <div key={r} className={cn("drift", r === 1 && "[animation-direction:reverse]")}>
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              aria-hidden={copy || undefined}
              className="flex flex-wrap justify-center gap-4 pe-4 motion-safe:flex-nowrap md:gap-5 md:pe-5"
            >
              {row.map((c) => (
                <li key={c.name} className="w-44 shrink-0 md:w-64">
                  <LogoTile client={c} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}

export function ClientGrid() {
  return (
    <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
      {clients.map((c) => (
        <li
          key={c.name}
          className="lift w-[calc(50%-0.5rem)] text-center md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
        >
          <LogoTile client={c} />
          <span className="mt-3 block font-semibold">{c.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** Event as a 4:3 card. Events published without photos get a crescent in the same frame. */
export function EventCard({ event, index }: { event: EventItem; index: number }) {
  const photo = cardPhotoOf(event);
  return (
    <Link
      to="/events/$slug"
      params={{ slug: event.slug }}
      className="group block"
      draggable={false}
    >
      <div className="frame aspect-[4/3]">
        {photo ? (
          <Cut src={photo} alt="" />
        ) : (
          <Crescent
            part={index % 2 ? 2 : 0}
            className="absolute -end-[12%] -bottom-[45%] w-[85%] text-gold transition-transform duration-1000 ease-out group-hover:rotate-45"
          />
        )}
      </div>
      <p className="mt-5 min-h-[1.9em] text-[15px] font-semibold text-gold-deep">{event.date}</p>
      <h3 className="mt-1 line-clamp-2 text-[1.3rem] transition-colors group-hover:text-gold-deep">
        {event.title}
      </h3>
    </Link>
  );
}

/** Embedded PDF with a plain download fallback for browsers that can't preview it. */
export function PolicyDocument({ file, title }: { file: string; title: string }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:items-start lg:gap-14">
      <aside className="lg:sticky lg:top-28">
        <p className="text-[17px] font-semibold">{title}</p>
        <p className="text-[15px] text-muted-foreground">ملف PDF</p>
        <div className="mt-5 flex flex-wrap gap-3 lg:flex-col">
          <a href={file} download className="btn btn-gold">
            <Download className="size-4" />
            تحميل الوثيقة
          </a>
          <a href={file} target="_blank" rel="noreferrer" className="btn btn-line">
            فتح في نافذة جديدة
          </a>
        </div>
        <p className="mt-6 text-[15px] text-muted-foreground">
          لديك سؤال عن هذه الوثيقة؟{" "}
          <Link to="/contact" className="text-link">
            تواصل معنا
          </Link>
        </p>
      </aside>
      <object
        data={file}
        type="application/pdf"
        aria-label={title}
        className="hidden h-[82vh] min-h-[520px] w-full overflow-hidden rounded-[1.25rem] bg-paper md:block"
      >
        <div className="grid h-full place-items-center p-10 text-center">
          <div>
            <FileText className="mx-auto size-10 text-gold" strokeWidth={1.4} />
            <p className="mt-4 text-muted-foreground">لا يدعم متصفحك عرض الملف هنا.</p>
            <a className="text-link mt-2 inline-block" href={file}>
              تحميل الوثيقة بصيغة PDF
            </a>
          </div>
        </div>
      </object>
    </div>
  );
}
