import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { PolicyDocument } from "@/components/site/blocks";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية — الوصل الوطنية" },
      {
        name: "description",
        content: "سياسة الخصوصية المعتمدة لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل.",
      },
      { property: "og:title", content: "سياسة الخصوصية" },
      { property: "og:description", content: "اطلع على سياسة الخصوصية الخاصة بالشركة." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="السياسات والضوابط" title="سياسة الخصوصية" />
      <Section>
        <PolicyDocument file="/docs/privacy-policy.pdf" title="سياسة الخصوصية" />
      </Section>
    </>
  ),
});
