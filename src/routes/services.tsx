import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { Building2, Clock3, GraduationCap, LockKeyhole, MessagesSquare, Scale } from "lucide-react";
import { services } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — الوصل الوطنية لتحصيل ديون جهات التمويل" },
      { name: "description", content: "التحصيل المبكر، تحصيل ديون الشركات، التحصيل عبر القنوات القانونية، التدريب، الاستشارات، وأمن المعلومات." },
      { property: "og:title", content: "خدمات الوصل الوطنية" },
      { property: "og:description", content: "حلول متكاملة لتحصيل الديون وفق ضوابط البنك المركزي السعودي." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

// one icon per service, in the order they appear in the data
const icons = [Clock3, Building2, Scale, GraduationCap, MessagesSquare, LockKeyhole];

function Services() {
  return (
    <>
      <PageHero
        eyebrow="خدماتنا"
        title="حلول متكاملة لتحصيل الديون"
        text="نقدم خدمات احترافية تلبي احتياجات جهات التمويل والشركات والأفراد"
      />
      <Section>
        <div className="grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length] ?? Clock3;
            return (
              <Reveal key={s.title} as="article" className="flex gap-5 bg-card p-7 md:p-10">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/30 text-gold">
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <h2 className="text-[1.15rem] leading-[1.7] text-ink">{s.title}</h2>
                  <p className="mt-3 text-[15.5px] leading-9 text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}
