import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionTitle } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { strategy } from "@/data/site";

const blocks = [
  { t: "تاريخنا", x: "أسست الوصل الوطنية في عام 2012 وأثبتت أنها الرائدة دوما في قطاع تحصيل الديون نظراً لما تمتلكه من كفاءات عالية الخبرة من أجل الوصول إلى الهدف الأسمى و هو رضى عملائنا." },
  { t: "متخصصون", x: "في الوصل الوطنية، نحن متخصصون في تقديم الحلول الاستثنائية لمساعدة عملائنا في تحصيل الأموال المستحقة بكفاءة عالية مع الحفاظ على أعلى معايير النزاهة." },
  { t: "أهدافنا", x: "في الوصل الوطنية، نفخر بتقديم الخدمة المغايرة والاستثنائية والفريدة من نوعها وبأحدث الطرق والأدوات والتقنيات، اضافة إلى كوادرنا المحترفة والتي تساهم على رضى عملائنا و بأقصى المعايير." },
  { t: "خبرة", x: "يتسم فريق عملنا بالخبرة العريقة الممتدة لسنوات مليئة بالأنجازات بجانب التطور التقني المتواجد لدينا من أجل تحقيق أعلى عائد في السوق المحلي مع تزويد عملائنا بالرؤى الايجابية والتوصيات بشأن حدود الأئتمان." },
  { t: "التزامنا", x: "في الوصل الوطنية، عملنا يتسم دوما بالشفافية المطلقة والتميز في تقديم الخدمات والمهنية العالية مع عملائنا تحت ضوابط و معايير واشتراطات البنك المركزي. وكما أننا ملتزمون بدعم قيمنا للأعمال التجارية الجيدة والمسؤولية الاجتماعية." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "نبذة عن الوصل الوطنية — تاريخنا ورؤيتنا ورسالتنا" },
      { name: "description", content: "وكالة رائدة لتحصيل الديون مقرها المملكة العربية السعودية، تأسست عام 2012 وتعمل وفق معايير البنك المركزي السعودي." },
      { property: "og:title", content: "نبذة عن الوصل الوطنية" },
      { property: "og:description", content: "تاريخ شركة الوصل الوطنية لتحصيل ديون جهات التمويل ورؤيتها وأهدافها ورسالتها." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="نبذة عن الوصل"
        title="مرحبًا بكم في شركة الوصل الوطنية لتحصيل ديون جهات التمويل"
        text="وهي وكالة رائدة لتحصيل الديون مقرها المملكة العربية السعودية"
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={(i % 2) * 80} className="rounded-xl border border-border bg-card p-8">
              <h2 className="text-lg text-gold">{b.t}</h2>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{b.x}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section muted>
        <SectionTitle kicker="التوجه الاستراتيجي والثقافي" title={strategy.intro} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg text-gold">رؤيتنا</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{strategy.vision}</p>
          </Reveal>
          <Reveal delay={90} className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg text-gold">أهدافنا</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {strategy.goals.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180} className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg text-gold">رسالتنا</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{strategy.mission}</p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
