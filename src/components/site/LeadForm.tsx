import { Button } from "@/components/ui/button";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { CircleCheck, Paperclip } from "lucide-react";
import { company } from "@/data/site";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-[#998c6b] bg-card px-4 py-3 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-gold focus:shadow-field";

function Field({
  label,
  optional,
  children,
  className,
  htmlFor,
}: {
  label: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
  htmlFor: string;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <label htmlFor={htmlFor} className="text-[15px] font-semibold">
        {label}
        {optional && (
          <span className="ms-1.5 text-[14px] font-normal text-muted-foreground">(اختياري)</span>
        )}
      </label>
      {children}
    </div>
  );
}

export function LeadForm({
  withCv = false,
  subject,
  submitLabel = "إرسال الرسالة",
}: {
  withCv?: boolean;
  subject: string;
  submitLabel?: string;
}) {
  const [sent, setSent] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const id = useId();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `الاسم: ${f.get("name") ?? ""}`,
      `رقم الجوال: ${f.get("phone") ?? ""}`,
      `الإيميل: ${f.get("email") ?? ""}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      String(f.get("title") || subject),
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
      <Field label="الاسم" htmlFor={`${id}-name`}>
        <input id={`${id}-name`} name="name" required autoComplete="name" className={field} />
      </Field>
      <Field label="رقم الجوال" htmlFor={`${id}-phone`}>
        <input
          id={`${id}-phone`}
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="05XXXXXXXX"
          className={cn(field, "figures text-right")}
        />
      </Field>
      <Field label="البريد الإلكتروني" htmlFor={`${id}-email`} className="md:col-span-2">
        <input
          id={`${id}-email`}
          name="email"
          required
          type="email"
          autoComplete="email"
          dir="ltr"
          className={cn(field, "text-right")}
        />
      </Field>
      <Field label="عنوان الرسالة" optional htmlFor={`${id}-title`} className="md:col-span-2">
        <input id={`${id}-title`} name="title" className={field} />
      </Field>
      <Field label="الرسالة" htmlFor={`${id}-message`} className="md:col-span-2">
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          className={cn(field, "resize-y leading-8")}
        />
      </Field>
      {withCv && (
        <div className="md:col-span-2">
          <p className="mb-2 text-[15px] font-semibold">السيرة الذاتية</p>
          <label
            htmlFor={`${id}-cv`}
            className="has-focus-visible:border-gold flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#998c6b] bg-card px-4 py-4 text-base text-muted-foreground transition-colors hover:border-gold"
          >
            <Paperclip className="size-4 shrink-0 text-gold" />
            <span className="truncate">{fileName ?? "اختر ملفًا بصيغة PDF أو Word"}</span>
          </label>
          <input
            id={`${id}-cv`}
            type="file"
            name="cv"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
          />
        </div>
      )}
      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <Button
          variant="unstyled"
          size="unstyled"
          type="submit"
          className="btn btn-gold rounded-full text-base font-semibold"
        >
          {submitLabel}
        </Button>
        <p className="text-[14.5px] text-muted-foreground">
          تُفتح الرسالة في برنامج البريد لديك لإكمال الإرسال.
        </p>
      </div>
      {sent && (
        <p
          role="status"
          className="flex items-start gap-2.5 rounded-lg bg-accent px-4 py-3 text-[15px] text-gold-deep md:col-span-2"
        >
          <CircleCheck className="mt-1 size-4 shrink-0" />
          <span>
            جهّزنا رسالتك في برنامج البريد. أكمل الإرسال من هناك، أو راسلنا مباشرة على{" "}
            <a href={`mailto:${company.email}`} className="underline underline-offset-4" dir="ltr">
              {company.email}
            </a>
          </span>
        </p>
      )}
    </form>
  );
}
