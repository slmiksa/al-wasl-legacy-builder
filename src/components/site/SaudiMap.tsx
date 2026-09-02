import { useState } from "react";
import { saudiRegions, saudiViewBox } from "@/data/saudi-map";
import { offices } from "@/data/site";

const regions = saudiRegions.slice(1);

export function SaudiMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-secondary p-4 md:p-8">
      <svg viewBox={saudiViewBox} className="h-auto w-full" role="img" aria-label="خريطة فروع شركة الوصل الوطنية في المملكة العربية السعودية">
        {regions.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="var(--gold)"
            fillOpacity={0.16}
            stroke="var(--gold)"
            strokeOpacity={0.45}
            strokeWidth={1.2}
          />
        ))}
      </svg>

      {offices.map((o) => (
        <a
          key={o.city}
          href={o.map}
          target="_blank"
          rel="noreferrer"
          onMouseEnter={() => setActive(o.city)}
          onMouseLeave={() => setActive(null)}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${o.x}%`, top: `${o.y}%` }}
          aria-label={`موقع فرع ${o.city} على الخريطة`}
        >
          <span className="relative grid place-items-center">
            <span className="absolute size-6 animate-ping rounded-full bg-gold/40" />
            <span className="relative size-3.5 rounded-full border-2 border-white bg-gold shadow" />
          </span>
          <span
            className={`absolute start-1/2 top-5 w-max -translate-x-1/2 rounded-md px-2.5 py-1 text-[11px] font-medium shadow-lg transition-all ${
              active === o.city
                ? "bg-ink text-white opacity-100"
                : "bg-white/90 text-ink opacity-90"
            }`}
          >
            {o.city} — {o.type}
          </span>
        </a>
      ))}
    </div>
  );
}
