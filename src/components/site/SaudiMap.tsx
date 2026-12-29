import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { saudiRegions, saudiViewBox } from "@/data/saudi-map";
import { offices } from "@/data/site";
import type { MapScene } from "@/lib/map-scene";
import { cn } from "@/lib/utils";

const regions = saudiRegions.slice(1);
/* المنطقة التي يقع فيها كل فرع: الشرقية، الرياض، مكة المكرمة */
const cityOfRegion: Record<number, string> = { 0: "الدمام", 1: "الرياض", 4: "جدة" };

/**
 * Branch list and relief map in one: pointing at either side lights the other. Until the
 * visitor does, it moves through the branches by itself. The drawn map is what shows
 * without WebGL or when the visitor prefers less motion.
 */
export function BranchMap() {
  const [active, setActive] = useState("جدة");
  const [ready, setReady] = useState(false);
  const [touring, setTouring] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const labels = useRef(new Map<string, HTMLElement>());
  const scene = useRef<MapScene | null>(null);

  const choose = (city: string) => {
    setTouring(false);
    setActive(city);
  };

  useEffect(() => scene.current?.setActive(active), [active, ready]);

  useEffect(() => {
    if (!touring) return;
    const id = setInterval(() => {
      setActive((now) => {
        const i = offices.findIndex((o) => o.city === now);
        return offices[(i + 1) % offices.length]?.city ?? now;
      });
    }, 3600);
    return () => clearInterval(id);
  }, [touring]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    import("@/lib/map-scene")
      .then(({ mountMap }) => {
        if (gone || !host.current) return;
        scene.current = mountMap(host.current, {
          regions,
          viewBox: saudiViewBox,
          active: "جدة",
          cities: offices.flatMap((o) => {
            const label = labels.current.get(o.city);
            const region = Object.entries(cityOfRegion).find(([, c]) => c === o.city)?.[0];
            return label && region
              ? [{ city: o.city, x: o.x, y: o.y, region: Number(region), label }]
              : [];
          }),
          onPick: (city) => {
            setTouring(false);
            setActive(city);
          },
          onReady: () => {
            setReady(true);
            setTouring(true);
          },
        });
      })
      .catch(() => {
        /* no WebGL: the drawn map is already on screen */
      });
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
      <ul className="order-2 grid gap-3 lg:order-1">
        {offices.map((o) => (
          <li
            key={o.city}
            onMouseEnter={() => choose(o.city)}
            onClick={() => choose(o.city)}
            onFocus={() => choose(o.city)}
            className={cn(
              "border-s-4 py-3 ps-6 transition-colors duration-500",
              active === o.city ? "border-gold" : "border-line",
            )}
          >
            <h2 className="text-[2.1rem]">
              {o.city}{" "}
              <span className="font-sans text-[15px] font-medium text-muted-foreground">
                {o.type === "رئيسي" ? "المقر الرئيسي" : "فرع"}
              </span>
            </h2>
            <p className="mt-1 text-[17px]">{o.address}</p>
            <p className="text-[15px] text-muted-foreground">{o.full}</p>
            <a
              href={o.map}
              target="_blank"
              rel="noreferrer"
              className="text-link mt-2 inline-flex items-center gap-2 text-[15px]"
            >
              <MapPin className="size-4" />
              عرض على الخريطة
            </a>
          </li>
        ))}
      </ul>

      <div
        ref={host}
        className="relative order-1 cursor-default lg:order-2"
        role="img"
        aria-label="خريطة فروع شركة الوصل الوطنية في المملكة العربية السعودية"
      >
        <svg
          viewBox={saudiViewBox}
          aria-hidden
          className={cn("h-auto w-full transition-opacity duration-300", ready && "opacity-0")}
        >
          {regions.map((d, i) => {
            const city = cityOfRegion[i];
            return (
              <path
                key={i}
                d={d}
                onMouseEnter={city ? () => choose(city) : undefined}
                className={cn(
                  "stroke-background transition-colors duration-300",
                  !city && "fill-line",
                  city && (active === city ? "fill-gold" : "fill-gold-soft"),
                )}
                strokeWidth={2}
              />
            );
          })}
        </svg>

        {offices.map((o) => (
          <span
            key={o.city}
            ref={(el) => {
              if (el) labels.current.set(o.city, el);
            }}
            className="pointer-events-none absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${o.x}%`, top: `${o.y}%` }}
          >
            {!ready && (
              <span className="size-4 rounded-full border-[3px] border-background bg-gold-deep" />
            )}
            <span
              className={cn(
                "rounded-full border border-gold-soft px-4 py-1 text-[14px] font-semibold whitespace-nowrap shadow-menu transition-colors duration-300 md:text-[16px]",
                ready ? "-translate-y-1/2" : "absolute top-full",
                active === o.city ? "bg-gold-fill text-on-dark" : "bg-background text-ink",
              )}
            >
              {o.city}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
