import { useEffect, useRef, useState } from "react";
import type { MarkScene } from "@/lib/mark-scene";
import { cn } from "@/lib/utils";

/** The logo's three crescents, traced from LOGO03.png: top, left, right. */
const crescents = [
  "M865 252A204.5 204.5 0 1 0 542 370A176 176 0 1 1 865 252Z",
  "M705 412A204.5 204.5 0 1 1 386 284A176 176 0 1 0 705 412Z",
  "M598 360A204.5 204.5 0 1 1 775 655A176 176 0 1 0 598 360Z",
] as const;

export type Part = 0 | 1 | 2;

export function FlatMark({ className }: { className?: string }) {
  return (
    <svg viewBox="300 4 686 652" aria-hidden fill="currentColor" className={className}>
      {crescents.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** One crescent alone, cropped to its own circle. */
export function Crescent({ part, className }: { part: Part; className?: string }) {
  const [x, y] = [
    [461, 4],
    [300, 245.5],
    [576, 246.5],
  ][part] as [number, number];
  return (
    <svg viewBox={`${x} ${y} 409 409`} aria-hidden fill="currentColor" className={className}>
      <path d={crescents[part]} />
    </svg>
  );
}

/**
 * The mark in solid gold, turning with the pointer and the scroll. The flat logo is
 * drawn first and stays when WebGL is missing or the visitor prefers less motion.
 */
export function GoldMark({
  active = null,
  className,
}: {
  active?: Part | null;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<MarkScene | null>(null);
  const latest = useRef(active);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    latest.current = active;
    scene.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    import("@/lib/mark-scene")
      .then(({ mountMark }) => {
        if (gone || !host.current) return;
        scene.current = mountMark(host.current, {
          active: latest.current,
          onReady: () => setReady(true),
        });
      })
      .catch(() => {
        /* no WebGL: the flat mark is already on screen */
      });
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div ref={host} aria-hidden className={cn("relative aspect-square", className)}>
      <svg
        viewBox="300 4 686 652"
        className={cn(
          "absolute inset-[11%] size-[78%] transition-opacity duration-300",
          ready && "opacity-0",
        )}
      >
        {crescents.map((d, i) => (
          <path
            key={d}
            d={d}
            className={cn(
              "transition-colors duration-500",
              active === null || active === i ? "fill-gold" : "fill-gold-soft",
            )}
          />
        ))}
      </svg>
    </div>
  );
}
