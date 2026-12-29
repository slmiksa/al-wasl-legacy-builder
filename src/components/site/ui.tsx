import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { FlatMark, GoldMark } from "./Mark";
import { RisingWords } from "./motion";
import { Cut } from "./Img";

/** Inner-page opening: a tall beige band, the title, and the gold mark turning beside it. */
export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <GoldMark className="mx-auto mt-6 -mb-2 w-56 sm:w-64 md:absolute! md:m-0 md:top-1/2 md:-end-10 md:w-[27rem] md:-translate-y-1/2 lg:end-4 lg:w-[31rem]" />
      <div className="shell relative flex flex-col justify-end pt-4 pb-12 md:min-h-[31rem] md:justify-center md:py-20">
        <nav aria-label="مسار التصفح" className="flex gap-2 text-[15px] text-ink-soft">
          <Link to="/" className="hover:text-gold-deep">
            الرئيسية
          </Link>
          {eyebrow && (
            <>
              <span aria-hidden>/</span>
              <span>{eyebrow}</span>
            </>
          )}
        </nav>
        <h1 className="mt-4 text-[clamp(2.3rem,4.6vw,4.25rem)] leading-[1.35] md:max-w-[58%]">
          <RisingWords text={title} />
        </h1>
        {text && (
          <p className="after-title mt-4 text-[18px] text-ink-soft md:max-w-[50%] md:text-[21px]">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}

export function SectionTitle({
  title,
  text,
  className,
  action,
}: {
  title: string;
  text?: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="max-w-[22ch] text-[clamp(2rem,3.7vw,3.4rem)] leading-[1.35]">{title}</h2>
      {text && <div className="mt-4 max-w-[62ch] text-[18px] opacity-85">{text}</div>}
      {action && <div className="mt-7">{action}</div>}
    </div>
  );
}

export function Section({
  children,
  className,
  gold,
  muted,
  id,
}: {
  children: ReactNode;
  className?: string;
  gold?: boolean;
  muted?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-20 md:py-36",
        gold && "surface-gold",
        muted && "bg-paper",
        className,
      )}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

/** A 4:5 studio portrait; people without a photo get the mark on the same backdrop. */
export function Portrait({
  src,
  name,
  className,
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  return (
    <div className={cn("frame aspect-[4/5] bg-portrait", className)}>
      {src ? (
        <Cut src={src} alt={name} />
      ) : (
        <FlatMark className="absolute inset-0 m-auto w-[38%] text-background/70" />
      )}
    </div>
  );
}

/** A 4:3 scene. */
export function Scene({
  src,
  alt,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("frame aspect-[4/3]", className)}>
      <Cut src={src} alt={alt} eager={eager} />
    </div>
  );
}
