import { createFileRoute, Link } from "@tanstack/react-router";
import { company, stats } from "@/data/site";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: "Alwasl National Debt Collection Company" },
      { name: "description", content: "A leading Saudi debt collection agency established in 2012, licensed and supervised by the Saudi Central Bank." },
      { property: "og:title", content: "Alwasl National Debt Collection Company" },
      { property: "og:description", content: "Professional debt collection services across Jeddah, Riyadh and Dammam." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/en" },
    ],
    links: [{ rel: "canonical", href: "/en" }],
  }),
  component: En,
});

function En() {
  return (
    <div dir="ltr" className="min-h-screen bg-background">
      <section className="surface-dark">
        <div className="mx-auto max-w-5xl px-5 py-24 text-center">
          <img src={company.logo} alt="Alwasl National logo" className="mx-auto w-40" width={320} height={279} />
          <h1 className="mt-8 text-2xl md:text-4xl">Alwasl National Debt Collection Company</h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75">
            A leading debt collection agency based in Saudi Arabia, established in 2012 and operating under the supervision
            of the Saudi Central Bank, with branches in Jeddah, Riyadh and Dammam.
          </p>
          <Link
            to="/"
            className="mt-9 inline-flex rounded-md bg-gold px-7 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-deep"
          >
            النسخة العربية
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-16 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-6 text-center">
            <p className="text-xl font-semibold text-gold-deep">{s.value}</p>
            <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p>{company.address}</p>
        <p className="mt-2">
          <a className="text-gold-deep" href={`mailto:${company.email}`}>{company.email}</a> · {company.unified}
        </p>
      </footer>
    </div>
  );
}
