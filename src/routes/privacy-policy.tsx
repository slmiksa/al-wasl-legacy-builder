import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية — الوصل الوطنية" },
      { name: "description", content: "سياسة الخصوصية المعتمدة لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل." },
      { property: "og:title", content: "سياسة الخصوصية" },
      { property: "og:description", content: "اطلع على سياسة الخصوصية الخاصة بالشركة." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="الضوابط والسياسات" title="سياسة الخصوصية" />
      <Section>
        <object data="/docs/privacy-policy.pdf" type="application/pdf" className="h-[80vh] w-full rounded-xl border border-border">
          <a className="text-gold-deep" href="/docs/privacy-policy.pdf">تحميل الوثيقة (PDF)</a>
        </object>
      </Section>
    </>
  ),
});
