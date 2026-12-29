import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Crescent, type Part } from "@/components/site/Mark";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        name: "description",
        content:
          "التحصيل المبكر، تحصيل ديون الشركات، التحصيل عبر القنوات القانونية، التدريب، الاستشارات، وأمن المعلومات.",
      },
      { property: "og:title", content: "خدمات الوصل الوطنية" },
      {
        property: "og:description",
        content: "حلول متكاملة لتحصيل الديون وفق ضوابط البنك المركزي السعودي.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

// each card slides over the one before it, so neighbours differ in tone
const tones = ["bg-paper", "bg-accent", "bg-gold-soft", "surface-gold"];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="خدماتنا"
        title="حلول متكاملة لتحصيل الديون"
        text="نقدم خدمات احترافية تلبي احتياجات جهات التمويل والشركات والأفراد"
      />
      <Section>
        <div className="grid gap-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              style={{ top: `${6 + i * 0.75}rem` }}
              className={cn(
                "relative overflow-hidden rounded-[1.25rem] p-8 md:sticky md:grid md:min-h-[26rem] md:grid-cols-2 md:items-end md:gap-12 md:p-14",
                tones[i % tones.length],
              )}
            >
              <Crescent
                part={(i % 3) as Part}
                className={cn(
                  "absolute -end-16 -top-16 size-56 md:size-80",
                  tones[i % tones.length] === "surface-gold" ? "text-gold-soft" : "text-gold",
                )}
              />
              <h2 className="relative pt-40 text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.35] md:self-start md:pt-0">
                {s.title}
              </h2>
              <p className="relative mt-4 text-[17px] md:text-[19px]">{s.text}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
