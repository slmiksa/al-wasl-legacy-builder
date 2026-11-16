import { Link } from "@tanstack/react-router";
import { Check, Download, FileText } from "lucide-react";
import { Reveal } from "./Reveal";
import { strategy } from "@/data/site";

/** Vision, mission and goals in one bordered panel; used on the home and about pages. */
export function StrategyPanel({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Reveal className="grid overflow-hidden rounded-[14px] border border-line bg-card md:grid-cols-2">
      <div className="border-b border-line p-7 md:p-9">
        <H className="text-[15px] text-gold-deep">رؤيتنا</H>
        <p className="display mt-4 text-[1.15rem] font-medium leading-[1.9] text-ink">{strategy.vision}</p>
      </div>
      <div className="border-b border-line p-7 md:border-s md:p-9">
        <H className="text-[15px] text-gold-deep">رسالتنا</H>
        <p className="mt-4 text-[15.5px] leading-9 text-muted-foreground">{strategy.mission}</p>
      </div>
      <div className="bg-paper p-7 md:col-span-2 md:p-9">
        <H className="text-[15px] text-gold-deep">أهدافنا</H>
        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {strategy.goals.map((g) => (
            <li key={g} className="flex items-start gap-3 text-[15px] leading-8 text-ink-soft">
              <Check className="mt-2 size-4 shrink-0 text-gold" />
              {g}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/** Embedded PDF with a plain download fallback for browsers that can't preview it. */
export function PolicyDocument({ file, title }: { file: string; title: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_17rem] lg:items-start">
      <object
        data={file}
        type="application/pdf"
        aria-label={title}
        className="h-[78vh] min-h-[520px] w-full overflow-hidden rounded-[14px] border border-line bg-paper"
      >
        <div className="grid h-full place-items-center p-10 text-center">
          <div>
            <FileText className="mx-auto size-10 text-gold" strokeWidth={1.4} />
            <p className="mt-4 text-[15px] text-muted-foreground">لا يدعم متصفحك عرض الملف هنا.</p>
            <a className="mt-4 inline-block font-medium text-gold-deep underline underline-offset-4" href={file}>
              تحميل الوثيقة بصيغة PDF
            </a>
          </div>
        </div>
      </object>
      <aside className="soft-card p-6 lg:sticky lg:top-28">
        <FileText className="size-6 text-gold" strokeWidth={1.5} />
        <p className="mt-4 text-[15px] font-semibold leading-7 text-ink">{title}</p>
        <p className="mt-1 text-[13px] text-muted-foreground">ملف PDF</p>
        <a
          href={file}
          download
          className="mt-5 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[14.5px] font-medium text-primary-foreground transition-colors hover:bg-gold-deep"
        >
          <Download className="size-4" />
          تحميل الوثيقة
        </a>
        <a
          href={file}
          target="_blank"
          rel="noreferrer"
          className="mt-2 block rounded-full border border-line px-5 py-2.5 text-center text-[14.5px] font-medium text-ink transition-colors hover:border-gold hover:text-gold-deep"
        >
          فتح في نافذة جديدة
        </a>
        <p className="mt-6 border-t border-line pt-5 text-[13.5px] leading-7 text-muted-foreground">
          لديك سؤال عن هذه الوثيقة؟{" "}
          <Link to="/contact" className="font-medium text-gold-deep underline underline-offset-4">
            تواصل معنا
          </Link>
        </p>
      </aside>
    </div>
  );
}
