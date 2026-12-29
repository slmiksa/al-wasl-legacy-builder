import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { PolicyDocument } from "@/components/site/blocks";

export const Route = createFileRoute("/collection-rules")({
  head: () => ({
    meta: [
      { title: "قواعد تنظيم شركات تحصيل الديون — الوصل الوطنية" },
      {
        name: "description",
        content:
          "قواعد تنظيم شركات تحصيل الديون الصادرة عن البنك المركزي السعودي والمعتمدة لدى الوصل الوطنية.",
      },
      { property: "og:title", content: "قواعد تنظيم شركات تحصيل الديون" },
      {
        property: "og:description",
        content: "اطلع على القواعد التنظيمية لعمل شركات تحصيل الديون.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/collection-rules" },
    ],
    links: [{ rel: "canonical", href: "/collection-rules" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="السياسات والضوابط" title="قواعد تنظيم شركات تحصيل الديون" />
      <Section>
        <PolicyDocument file="/docs/collection-rules.pdf" title="قواعد تنظيم شركات تحصيل الديون" />
      </Section>
    </>
  ),
});
