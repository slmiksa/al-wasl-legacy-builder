import { createFileRoute, Link } from "@tanstack/react-router";
import { company, officeImages, offices, stats } from "@/data/site";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: "Alwasl National Debt Collection Company" },
      { name: "description", content: "A leading Saudi debt collection agency established in 2012, licensed and supervised by the Saudi Central Bank." },
      { property: "og:title", content: "Alwasl National Debt Collection Company" },
      { property: "og:description", content: "Professional debt collection services across Jeddah, Riyadh and Dammam." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/en" },
    ],
    links: [{ rel: "canonical", href: "/en" }],
  }),
  component: En,
});

const statsEn: Record<string, string> = {
  "عام التأسيس": "Founded",
  "موظف محصل": "Collection agents",
  "موظف اداري": "Administrative staff",
  "محامي ومحامية": "Lawyers",
  "أفرع": "Branches",
  "اجمالي التحصيل": "Total collected",
};

function En() {
  return (
    <div dir="ltr" lang="en" className="bg-background [font-family:'IBM_Plex_Sans_Arabic',system-ui,sans-serif]">
      <section className="hero-canvas relative overflow-hidden border-b border-line">
        <div aria-hidden className="lattice pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="rise">
            <p className="text-[14px] font-medium text-gold-deep">Supervised and regulated by the Saudi Central Bank</p>
            <h1 className="mt-5 text-[2.2rem] leading-[1.2] tracking-normal text-ink [font-family:inherit] md:text-[3.2rem]">
              Alwasl National Debt Collection Company
            </h1>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-8 text-muted-foreground">
              A leading debt collection agency based in Saudi Arabia, established in 2012 and operating under the
              supervision of the Saudi Central Bank, with branches in Jeddah, Riyadh and Dammam.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gold px-7 py-3 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-gold-deep"
              >
                Contact us on WhatsApp
              </a>
              <Link
                to="/"
                lang="ar"
                className="rounded-full border border-ink/15 bg-card px-7 py-3 text-[15px] font-medium text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                النسخة العربية
              </Link>
            </div>
          </div>
          <img
            src={officeImages[0]}
            alt="Alwasl National head office reception in Jeddah"
            className="frame-in aspect-[4/3.2] w-full rounded-[18px] object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <dl className="grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="border-b border-line py-7 pe-4">
              <dt className="text-[13.5px] text-muted-foreground">{statsEn[s.label] ?? s.label}</dt>
              <dd className="figures mt-2 text-[1.9rem] font-semibold leading-none text-ink">
                {s.value.replace(" مليار ريال", "")}
                {s.value.includes("مليار") && <span className="ms-1.5 text-[15px] text-muted-foreground">billion SAR</span>}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {offices.map((o, i) => (
            <a
              key={o.city}
              href={o.map}
              target="_blank"
              rel="noreferrer"
              className="soft-card card-link p-6"
            >
              <p className="text-[13px] text-gold-deep">{i === 0 ? "Head office" : "Branch"}</p>
              <p className="mt-1 text-xl font-semibold text-ink">{["Jeddah", "Riyadh", "Dammam"][i] ?? o.city}</p>
              <p className="mt-3 text-[14px] text-muted-foreground">View on map</p>
            </a>
          ))}
        </div>

        <p className="figures mt-14 text-[15px] text-muted-foreground">
          <a className="text-gold-deep underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <span className="mx-3 text-line">|</span>
          <a className="hover:text-gold-deep" href={`tel:${company.unified}`}>
            {company.unified}
          </a>
          <span className="mx-3 text-line">|</span>
          Toll free{" "}
          <a className="hover:text-gold-deep" href={`tel:${company.toll}`}>
            {company.toll}
          </a>
        </p>
      </section>
    </div>
  );
}
