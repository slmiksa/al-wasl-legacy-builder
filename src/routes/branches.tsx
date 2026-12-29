import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Scene, Section } from "@/components/site/ui";
import { BranchMap } from "@/components/site/SaudiMap";
import { officeImages } from "@/data/site";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "فروعنا — جدة والرياض والدمام" },
      {
        name: "description",
        content:
          "فروع شركة الوصل الوطنية لتحصيل ديون جهات التمويل في جدة والرياض والدمام مع مواقعها على الخريطة.",
      },
      { property: "og:title", content: "فروع الوصل الوطنية" },
      { property: "og:description", content: "تعرف على مواقع فروعنا في المملكة العربية السعودية." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/branches" },
    ],
    links: [{ rel: "canonical", href: "/branches" }],
  }),
  component: Branches,
});

function Branches() {
  return (
    <>
      <PageHero
        eyebrow="فروعنا"
        title="حضور في أهم مدن المملكة"
        text="نخدم عملاءنا عبر فروعنا في جدة والرياض والدمام"
      />
      <Section className="overflow-x-clip">
        <BranchMap />
        <ul className="mt-24 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {officeImages.map((src, i) => (
            <li key={src} className="group">
              <Scene src={src} alt={`من داخل مقر الوصل الوطنية ${i + 1}`} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
