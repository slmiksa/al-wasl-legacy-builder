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
    <section className="surface-dark relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, var(--gold-soft) 0, transparent 45%), radial-gradient(circle at 85% 80%, var(--gold) 0, transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24">
        {eyebrow && (
          <p className="mb-3 text-xs font-medium tracking-[0.25em] text-gold-soft">{eyebrow}</p>
        )}
        <h1 className="max-w-3xl text-2xl leading-[1.5] md:text-4xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 md:text-base">{text}</p>}
        <div className="mt-8 h-px w-40 gold-rule" />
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
        <p className="mb-3 text-xs font-medium tracking-[0.22em] text-gold">{kicker}</p>
      )}
      <h2 className={cn("text-xl leading-[1.6] md:text-3xl", light ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {text && (
        <p className={cn("mt-4 text-sm leading-8 md:text-[15px]", light ? "text-white/70" : "text-muted-foreground")}>
          {text}
        </p>
      )}
      <div className={cn("mt-6 h-px w-28 gold-rule", center && "mx-auto")} />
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
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        dark && "surface-dark",
        muted && !dark && "bg-secondary",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-5">{children}</div>
    </section>
  );
}

/** Placeholder used where the original site's image is no longer available. */
export function BrandFrame({ className, label }: { className?: string; label?: string }) {
  return (
    <div
      className={cn(
        "grid place-items-center overflow-hidden bg-secondary text-center",
        className,
      )}
    >
      <div className="p-6">
        <img
          src={company.logo}
          alt=""
          aria-hidden
          className="mx-auto h-14 w-auto opacity-30"
          loading="lazy"
        />
        {label && <p className="mt-3 text-[11px] leading-6 text-muted-foreground">{label}</p>}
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
