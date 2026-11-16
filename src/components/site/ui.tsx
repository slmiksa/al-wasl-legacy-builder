import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { company } from "@/data/site";

/** Inner-page header: breadcrumb, title and an optional lede, set on the paper tone. */
export function PageHero({
  eyebrow,
  title,
  text,
  aside,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="hero-canvas relative overflow-hidden border-b border-line">
      <div aria-hidden className="lattice pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="rise">
          <nav aria-label="مسار التصفح" className="mb-6 flex items-center gap-2 text-[13px] text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-gold-deep">
              الرئيسية
            </Link>
            {eyebrow && (
              <>
                <span aria-hidden className="text-gold/60">/</span>
                <span className="text-gold-deep">{eyebrow}</span>
              </>
            )}
          </nav>
          <h1 className="max-w-3xl text-[1.9rem] leading-[1.5] text-ink md:text-[2.75rem] md:leading-[1.45]">
            {title}
          </h1>
          {text && (
            <p className="mt-5 max-w-[56ch] text-base leading-8 text-muted-foreground md:text-[17px] md:leading-9">
              {text}
            </p>
          )}
        </div>
        {aside && <div className="rise [animation-delay:120ms]">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionTitle({
  kicker,
  title,
  text,
  center,
  light,
  className,
  action,
}: {
  kicker?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6",
        center ? "mx-auto max-w-3xl items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-3xl", center && "mx-auto")}>
        {kicker && (
          <p
            className={cn(
              "mb-4 flex items-center gap-3 text-[15px] font-semibold",
              center && "justify-center",
              light ? "text-gold-soft" : "text-gold-deep",
            )}
          >
            <span aria-hidden className="kicker-bar" />
            {kicker}
          </p>
        )}
        <h2
          className={cn(
            "text-[1.55rem] leading-[1.6] md:text-[2.1rem] md:leading-[1.55]",
            light ? "text-on-dark" : "text-ink",
          )}
        >
          {title}
        </h2>
        {text && (
          <p
            className={cn(
              "mt-4 max-w-[62ch] text-base font-medium leading-8 md:text-[17px] md:leading-9",
              center && "mx-auto",
              light ? "text-on-dark/90" : "text-muted-foreground",
            )}
          >
            {text}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  dark,
  muted,
  id,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  muted?: boolean;
  id?: string;
}) {
  if (dark) {
    return (
      <section id={id} className={cn("px-3 py-6 md:px-5 md:py-10", className)}>
        <div className="surface-dark relative overflow-hidden rounded-[22px] px-5 py-16 md:rounded-[28px] md:py-24">
          <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-7xl">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={cn("relative py-16 md:py-24", muted && "border-y border-line bg-paper", className)}
    >
      <div className="relative mx-auto max-w-7xl px-5">{children}</div>
    </section>
  );
}

/** Placeholder used where the original site's image is no longer available. */
export function BrandFrame({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn("relative grid place-items-center overflow-hidden bg-paper text-center", className)}>
      <div aria-hidden className="lattice absolute inset-0 [mask-image:none]" />
      <div className="relative p-6">
        <img src={company.logo} alt="" aria-hidden className="mx-auto h-12 w-auto opacity-60" loading="lazy" />
        {label && <p className="mt-3 text-xs leading-6 text-muted-foreground">{label}</p>}
      </div>
    </div>
  );
}

export function Avatar({
  src,
  name,
  className,
}: {
  src: string | null;
  name: string;
  className?: string;
}) {
  if (!src) {
    // first letters of the first and last names, e.g. "ي م"
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts.at(-1)?.[0] ?? "";
    const initials = parts.length > 1 ? `${first} ${last}` : first;
    return (
      <div
        aria-label={name}
        role="img"
        className={cn(
          "display grid place-items-center rounded-full border border-gold/25 bg-paper text-lg font-semibold text-gold-deep",
          className,
        )}
      >
        {initials}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      className={cn("rounded-full bg-portrait object-cover object-top", className)}
    />
  );
}

/** Studio portrait in a 4:5 frame on the photographs' own backdrop colour. */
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
    <div
      className={cn("relative aspect-[4/5] overflow-hidden rounded-[12px] bg-portrait", className)}
    >
      {src ? (
        <img src={src} alt={name} loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <img src={company.logo} alt="" aria-hidden className="w-1/3 opacity-40 mix-blend-multiply" loading="lazy" />
          <span className="sr-only">{name}</span>
        </div>
      )}
    </div>
  );
}
