import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/ui";

export const Route = createFileRoute("/principles")({
  head: () => ({
    meta: [
      { title: "مبادئ حماية عملاء المؤسسات المالية" },
      { name: "description", content: "وثيقة مبادئ حماية عملاء المؤسسات المالية المعتمدة لدى شركة الوصل الوطنية لتحصيل ديون جهات التمويل." },
      { property: "og:title", content: "مبادئ حماية عملاء المؤسسات المالية" },
      { property: "og:description", content: "اطلع على وثيقة مبادئ حماية العملاء." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/principles" },
    ],
    links: [{ rel: "canonical", href: "/principles" }],
  }),
  component: () => (
    <>
      <PageHero eyebrow="الضوابط والسياسات" title="مبادئ حماية عملاء المؤسسات المالية" />
      <Section>
        <object data="/docs/principles.pdf" type="application/pdf" className="h-[80vh] w-full rounded-xl border border-border">
          <a className="text-gold-deep" href="/docs/principles.pdf">تحميل الوثيقة (PDF)</a>
        </object>
      </Section>
    </>
  ),
});
