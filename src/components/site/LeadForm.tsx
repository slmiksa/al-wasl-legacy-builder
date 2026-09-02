import { useState, type FormEvent } from "react";
import { company } from "@/data/site";

export function LeadForm({ withCv = false, subject }: { withCv?: boolean; subject: string }) {
  const [sent, setSent] = useState(false);

  const field =
    "w-full rounded-2xl border border-gold/15 bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold";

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
    <form onSubmit={onSubmit} className="grid gap-4">
      <input name="name" required placeholder="الاسم" className={field} />
      <input name="phone" required placeholder="رقم الجوال" className={field} inputMode="tel" />
      <input name="email" required type="email" placeholder="الإيميل" className={field} />
      <input name="title" placeholder="عنوان الرسالة" className={field} />
      <textarea name="message" required rows={5} placeholder="الرسالة" className={field} />
      {withCv && (
        <label className="grid gap-2 text-sm text-muted-foreground">
          السيرة الذاتية
          <input type="file" name="cv" accept=".pdf,.doc,.docx" className={field} />
        </label>
      )}
      <button
        type="submit"
        className="justify-self-start rounded-full bg-gold px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-gold-deep"
      >
        إرسال
      </button>
      {sent && (
        <p className="text-sm text-gold-deep">
          تم تجهيز رسالتك، أكمل الإرسال من برنامج البريد لديك أو راسلنا مباشرة على {company.email}
        </p>
      )}
    </form>
  );
}
