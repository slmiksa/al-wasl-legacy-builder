import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";
import { PolicyDocument } from "@/components/site/blocks";

export const Route = createFileRoute("/principles")({
  head: () => ({
    meta: [
      { title: "مبادئ حماية عملاء المؤسسات المالية — الوصل الوطنية" },
      {
        name: "description",
        content:
          "وثيقة مبادئ حماية عملاء المؤسسات المالية المعتمدة لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل.",
      },
      { property: "og:title", content: "مبادئ حماية عملاء المؤسسات المالية" },
      { property: "og:description", content: "اطلع على وثيقة مبادئ حماية العملاء." },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/principles" },
    ],
    links: [{ rel: "canonical", href: "/principles" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="السياسات والضوابط" title="مبادئ حماية عملاء المؤسسات المالية" />
      <Section>
        <PolicyDocument file="/docs/principles.pdf" title="مبادئ حماية عملاء المؤسسات المالية" />
      </Section>
    </>
  ),
});
