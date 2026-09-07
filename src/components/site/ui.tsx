import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { company } from "@/data/site";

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
    <section className="hero-canvas relative overflow-hidden">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 md:pb-24 md:pt-20">
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-card/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-gold-deep backdrop-blur">
            <span className="size-1.5 rounded-full bg-gold" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-2xl font-bold leading-[1.5] text-ink md:text-[2.6rem]">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-sm leading-8 text-muted-foreground md:text-base">{text}</p>}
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
}: {
  kicker?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      {kicker && (
        <p
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em]",
            light
              ? "border-white/15 bg-white/5 text-gold-soft"
              : "border-gold/20 bg-card/70 text-gold-deep",
          )}
        >
          <span className="size-1.5 rounded-full bg-gold" />
          {kicker}
        </p>
      )}
      <h2 className={cn("text-xl font-bold leading-[1.6] md:text-3xl", light ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {text && (
        <p className={cn("mt-4 text-sm leading-8 md:text-[15px]", light ? "text-white/85" : "text-muted-foreground")}>
          {text}
        </p>
      )}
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
      <section id={id} className={cn("px-4 py-8 md:py-12", className)}>
        <div className="surface-dark relative overflow-hidden rounded-[2rem] px-5 py-16 md:rounded-[2.5rem] md:py-24">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-25" />
          <div className="relative mx-auto max-w-7xl">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={cn(
        "relative py-16 md:py-24",
        muted && "bg-secondary/60",
        className,
      )}
    >
      {muted && <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-25" />}
      <div className="relative mx-auto max-w-7xl px-5">{children}</div>
    </section>
  );
}


/** Placeholder used where the original site's image is no longer available. */
export function BrandFrame({ className, label }: { className?: string; label?: string }) {
  return (
    <div
      className={cn(
        "grid place-items-center overflow-hidden bg-gradient-to-b from-accent to-secondary text-center",
        className,
      )}
    >
      <div className="p-6">
        <img
          src={company.logo}
          alt=""
          aria-hidden
          className="mx-auto h-14 w-auto opacity-70"
          loading="lazy"
        />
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
    const initials = name.trim().slice(0, 1);
    return (
      <div
        className={cn(
          "grid place-items-center rounded-full bg-gradient-to-br from-gold-deep to-gold-soft text-2xl font-semibold text-white",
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
      className={cn("rounded-full bg-secondary object-cover", className)}
    />
  );
}
