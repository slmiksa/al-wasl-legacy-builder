import { useState } from "react";
import { saudiRegions, saudiViewBox } from "@/data/saudi-map";
import { offices } from "@/data/site";

const regions = saudiRegions.slice(1);
/* الفروع الفعّالة: المنطقة الشرقية، الرياض، مكة المكرمة */
const activeRegions = new Set([0, 1, 4]);

export function SaudiMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="w-full overflow-hidden rounded-[14px] border border-line bg-paper p-4 md:p-8">
      <div className="relative w-full">
        <svg
          viewBox={saudiViewBox}
          className="h-auto w-full"
          role="img"
          aria-label="خريطة فروع شركة الوصل الوطنية في المملكة العربية السعودية"
        >
          {regions.map((d, i) => {
            const on = activeRegions.has(i);
            return (
              <path
                key={i}
                d={d}
                fill={on ? "var(--gold-soft)" : "var(--card)"}
                fillOpacity={on ? 0.7 : 1}
                stroke="var(--line)"
                strokeWidth={1.5}
              />
            );
          })}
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
              <span className="absolute size-7 rounded-full bg-gold/20" />
              <span className="relative size-3.5 rounded-full border-2 border-on-dark bg-ink shadow" />
            </span>
            <span
              className={`absolute left-1/2 top-5 w-max -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[12.5px] font-medium shadow-sm transition-colors ${
                active === o.city ? "bg-ink text-on-dark" : "bg-card text-ink ring-1 ring-line"
              }`}
            >
              {o.city}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
