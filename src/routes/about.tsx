import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Scene, Section } from "@/components/site/ui";
import { StrategyStory } from "@/components/site/blocks";
import { InkedText } from "@/components/site/motion";
import { officeImages } from "@/data/site";

const blocks = [
  {
    t: "تاريخنا",
    x: "أسست الوصل الوطنية في عام 2012 وأثبتت أنها الرائدة دوما في قطاع تحصيل الديون نظراً لما تمتلكه من كفاءات عالية الخبرة من أجل الوصول إلى الهدف الأسمى و هو رضى عملائنا.",
  },
  {
    t: "متخصصون",
    x: "في الوصل الوطنية، نحن متخصصون في تقديم الحلول الاستثنائية لمساعدة عملائنا في تحصيل الأموال المستحقة بكفاءة عالية مع الحفاظ على أعلى معايير النزاهة.",
  },
  {
    t: "أهدافنا",
    x: "في الوصل الوطنية، نفخر بتقديم الخدمة المغايرة والاستثنائية والفريدة من نوعها وبأحدث الطرق والأدوات والتقنيات، اضافة إلى كوادرنا المحترفة والتي تساهم على رضى عملائنا و بأقصى المعايير.",
  },
  {
    t: "خبرة",
    x: "يتسم فريق عملنا بالخبرة العريقة الممتدة لسنوات مليئة بالأنجازات بجانب التطور التقني المتواجد لدينا من أجل تحقيق أعلى عائد في السوق المحلي مع تزويد عملائنا بالرؤى الايجابية والتوصيات بشأن حدود الأئتمان.",
  },
  {
    t: "التزامنا",
    x: "في الوصل الوطنية، عملنا يتسم دوما بالشفافية المطلقة والتميز في تقديم الخدمات والمهنية العالية مع عملائنا تحت ضوابط و معايير واشتراطات البنك المركزي. وكما أننا ملتزمون بدعم قيمنا للأعمال التجارية الجيدة والمسؤولية الاجتماعية.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "نبذة عن الوصل الوطنية — تاريخنا ورؤيتنا ورسالتنا" },
      {
        name: "description",
        content:
          "وكالة رائدة لتحصيل الديون مقرها المملكة العربية السعودية، تأسست عام 2012 وتعمل وفق معايير البنك المركزي السعودي.",
      },
      { property: "og:title", content: "نبذة عن الوصل الوطنية" },
      {
        property: "og:description",
        content: "تاريخ شركة الوصل الوطنية لتحصيل ديون جهات التمويل ورؤيتها وأهدافها ورسالتها.",
      },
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
        <ul className="grid gap-6 md:grid-cols-3">
          {[
            [officeImages[0], "مدخل مقر الوصل الوطنية في جدة"],
            [officeImages[3], "صالة العمل في مقر الشركة"],
            [officeImages[2], "أحد موظفي الشركة في مكتبه"],
          ].map(([src = "", alt = ""]) => (
            <li key={src} className="lift group">
              <Scene src={src} alt={alt} />
            </li>
          ))}
        </ul>

        <div className="mt-20 border-t border-line md:mt-28">
          {blocks.map((b) => (
            <article
              key={b.t}
              className="grid gap-3 border-b border-line py-10 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-16"
            >
              <h2 className="text-[clamp(2rem,3.7vw,3.4rem)] leading-[1.3] text-gold-deep">
                {b.t}
              </h2>
              <InkedText text={b.x} className="text-[clamp(1.1rem,1.7vw,1.45rem)] leading-[2]" />
            </article>
          ))}
        </div>
      </Section>

      <StrategyStory />
    </>
  );
}
