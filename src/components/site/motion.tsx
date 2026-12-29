import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import Lenis from "lenis";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Eased wheel scrolling for the whole site. Touch keeps the device's own scrolling. */
export function SmoothScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (calm()) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -96 } });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // a leftover glide must not carry over into the next page
  useEffect(() => {
    lenis.current?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

/** Headline whose words rise into place, one after another, when the page opens. */
export function RisingWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      <span className="word-rise" style={{ animationDelay: `${120 + i * 80}ms` }}>
        {word}
      </span>{" "}
    </span>
  ));
}

/** A paragraph that inks itself in, word by word, as it is scrolled through. */
export function InkedText({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <p className={cn("ink-in", className)}>
      {words.map((word, i) => {
        const from = 14 + (i / words.length) * 34;
        return (
          <span
            key={i}
            style={{ animationRange: `cover ${from.toFixed(1)}% cover ${(from + 9).toFixed(1)}%` }}
          >
            {word}{" "}
          </span>
        );
      })}
    </p>
  );
}

/** A figure that counts up the first time it comes into view. */
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const end = Number(value);
    if (!el || !Number.isFinite(end) || calm()) return;
    const decimals = value.split(".")[1]?.length ?? 0;
    let raf = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1600, 1);
          el.textContent = (end * (1 - Math.pow(1 - t, 4))).toFixed(decimals);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span className="tabular-nums" ref={ref}>
      {value}
    </span>
  );
}

/** Index of the child block nearest the middle of the window, for scroll-told sections. */
export function useStep(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStep(refs.current.indexOf(e.target as HTMLElement));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    refs.current.slice(0, count).forEach((el) => el && seen.observe(el));
    return () => seen.disconnect();
  }, [count]);

  return [step, (i: number) => (el: HTMLElement | null) => void (refs.current[i] = el)] as const;
}

/** Draggable row that runs to the window edge, with its heading and arrows above. */
export function Carousel({
  heading,
  label,
  children,
}: {
  heading: ReactNode;
  label: string;
  children: ReactNode;
}) {
  const [viewport, embla] = useEmblaCarousel({
    direction: "rtl",
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    if (!embla) return;
    const update = () => setEdge({ start: !embla.canScrollPrev(), end: !embla.canScrollNext() });
    update();
    embla.on("select", update).on("reInit", update).on("scroll", update);
    return () => void embla.off("select", update).off("reInit", update).off("scroll", update);
  }, [embla]);

  const arrow =
    "grid size-14 cursor-pointer place-items-center rounded-full border border-gold text-gold-deep transition-colors hover:bg-gold-fill hover:text-on-dark disabled:cursor-default disabled:border-line disabled:bg-transparent disabled:text-gold-soft";

  return (
    <section aria-label={label} className="shell">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex gap-3">
          <button
            type="button"
            className={arrow}
            onClick={() => embla?.scrollPrev()}
            disabled={edge.start}
            aria-label="السابق"
          >
            <ArrowRight className="size-5" />
          </button>
          <button
            type="button"
            className={arrow}
            onClick={() => embla?.scrollNext()}
            disabled={edge.end}
            aria-label="التالي"
          >
            <ArrowLeft className="size-5" />
          </button>
        </div>
      </div>
      <div ref={viewport} className="mt-10 cursor-grab active:cursor-grabbing md:mt-14">
        <ul className="flex touch-pan-y gap-5 md:gap-6">{children}</ul>
      </div>
    </section>
  );
}
