import { createFileRoute, Link } from "@tanstack/react-router";
import { GoldMark } from "@/components/site/Mark";
import { Scene, Section } from "@/components/site/ui";
import { company, officeImages, offices, stats } from "@/data/site";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: "Alwasl National Debt Collection Company" },
      {
        name: "description",
        content:
          "A leading Saudi debt collection agency established in 2012, licensed and supervised by the Saudi Central Bank.",
      },
      { property: "og:title", content: "Alwasl National Debt Collection Company" },
      {
        property: "og:description",
        content: "Professional debt collection services across Jeddah, Riyadh and Dammam.",
      },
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
  أفرع: "Branches",
  "اجمالي التحصيل": "Total collected",
};

function En() {
  return (
    <div dir="ltr" lang="en">
      <section className="bg-paper overflow-hidden">
        <div className="shell grid items-center gap-10 pt-10 pb-16 md:grid-cols-[1.25fr_1fr] md:py-20 lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.12]">
              Alwasl National Debt Collection Company
            </h1>
            <p className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-ink-soft">
              A leading debt collection agency based in Saudi Arabia, established in 2012 and
              operating under the supervision of the Saudi Central Bank, with branches in Jeddah,
              Riyadh and Dammam.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={company.whatsapp} target="_blank" rel="noreferrer" className="btn btn-gold">
                Contact us on WhatsApp
              </a>
              <Link to="/" lang="ar" className="btn btn-line">
                النسخة العربية
              </Link>
            </div>
          </div>
          <GoldMark className="mx-auto w-[min(80vw,24rem)] max-md:order-first md:w-full" />
        </div>
      </section>

      <Section>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-muted-foreground">{statsEn[s.label] ?? s.label}</dt>
              <dd className="display text-[2.75rem] leading-tight font-semibold">
                {s.value.replace(" مليار ريال", "")}
                {s.value.includes("مليار") && (
                  <span className="ms-1.5 font-sans text-[15px]">billion SAR</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Scene
            src={officeImages[0] ?? ""}
            alt="Alwasl National head office reception in Jeddah"
          />
          <ul className="grid gap-7">
            {offices.map((o, i) => (
              <li key={o.city}>
                <h2 className="text-[1.75rem]">{["Jeddah", "Riyadh", "Dammam"][i] ?? o.city}</h2>
                <p className="text-muted-foreground">{i === 0 ? "Head office" : "Branch"}</p>
                <a href={o.map} target="_blank" rel="noreferrer" className="text-link">
                  View on map
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="figures mt-16 flex flex-wrap gap-x-10 gap-y-2 text-[17px]">
          <a className="text-link" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <a className="text-link" href={`tel:${company.unified}`}>
            {company.unified}
          </a>
          <span>
            Toll free{" "}
            <a className="text-link" href={`tel:${company.toll}`}>
              {company.toll}
            </a>
          </span>
        </div>
      </Section>
    </div>
  );
}
