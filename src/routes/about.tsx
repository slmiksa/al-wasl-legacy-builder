import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionTitle } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { StrategyPanel } from "@/components/site/blocks";
import { officeImages, strategy } from "@/data/site";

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
      { name: "twitter:card", content: "summary_large_image" },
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
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="grid grid-cols-2 gap-3">
              <img
                src={officeImages[0]}
                alt="مدخل مقر الوصل الوطنية في جدة"
                className="col-span-2 aspect-[16/10] w-full rounded-[14px] object-cover"
              />
              <img
                src={officeImages[3]}
                alt="صالة العمل في مقر الشركة"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[14px] object-cover"
              />
              <img
                src={officeImages[2]}
                alt="أحد موظفي الشركة في مكتبه"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[14px] object-cover"
              />
            </div>
          </Reveal>

          <div className="border-t border-line">
            {blocks.map((b) => (
              <Reveal key={b.t} as="article" className="grid gap-3 border-b border-line py-8 md:grid-cols-[9rem_1fr] md:gap-8">
                <h2 className="text-[1.1rem] text-gold-deep">{b.t}</h2>
                <p className="text-[15.5px] leading-9 text-ink-soft">{b.x}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section muted>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_2fr] lg:gap-16">
          <SectionTitle kicker="التوجه الاستراتيجي والثقافي" title={strategy.intro} className="self-start [&_h2]:text-[1.25rem] [&_h2]:font-semibold md:[&_h2]:text-[1.45rem]" />
          <StrategyPanel headingLevel="h2" />
        </div>
      </Section>
    </>
  );
}
