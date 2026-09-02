import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";

export const Route = createFileRoute("/collection-rules")({
  head: () => ({
    meta: [
      { title: "قواعد تنظيم شركات تحصيل الديون" },
      { name: "description", content: "قواعد تنظيم شركات تحصيل الديون الصادرة عن البنك المركزي السعودي والمعتمدة لدى الوصل الوطنية." },
      { property: "og:title", content: "قواعد تنظيم شركات تحصيل الديون" },
      { property: "og:description", content: "اطلع على القواعد التنظيمية لعمل شركات تحصيل الديون." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/collection-rules" },
    ],
    links: [{ rel: "canonical", href: "/collection-rules" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="الضوابط والسياسات" title="قواعد تنظيم شركات تحصيل الديون" />
      <Section>
        <object data="/docs/collection-rules.pdf" type="application/pdf" className="h-[80vh] w-full rounded-xl border border-border">
          <a className="text-gold-deep" href="/docs/collection-rules.pdf">تحميل الوثيقة (PDF)</a>
        </object>
      </Section>
    </>
  ),
});
