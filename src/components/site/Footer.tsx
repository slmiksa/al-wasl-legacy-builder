import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";
import { FlatMark } from "./Mark";

const socialClass =
  "grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold-deep";

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="shell pt-16 md:pt-24">
        <div className="surface-gold relative overflow-hidden rounded-[1.25rem] p-8 md:p-16 lg:p-20">
          <FlatMark className="hidden md:block absolute -end-20 -bottom-32 w-80 text-gold md:w-[34rem]" />
          <h2 className="relative max-w-[17ch] text-[clamp(2rem,4.4vw,4rem)] leading-[1.35]">
            لديك محفظة ديون متأخرة أو استفسار عن ملفك؟
          </h2>
          <p className="relative mt-4 max-w-[48ch] text-[18px]">
            تحدّث مع فريق خدمة العملاء عبر الهاتف أو الواتساب أو البريد الإلكتروني.
          </p>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn bg-background text-ink hover:bg-gold-soft"
            >
              <MessageCircle className="size-5" />
              تواصل عبر واتساب
            </a>
            <a
              href={`tel:${company.unified}`}
              className="figures btn bg-gold-deep text-on-dark hover:bg-ink"
            >
              <Phone className="size-4" />
              <span dir="ltr">{company.unified}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.25fr]">
        <div>
          <Link to="/" className="inline-block text-gold" aria-label="الرئيسية">
            <span className="logo-mask block h-24" />
          </Link>
          <p className="mt-5 max-w-xs text-[15px] text-ink-soft">
            {company.name}، شركة سعودية تأسست عام 2012، وتعمل تحت إشراف وتنظيم البنك المركزي
            السعودي.
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="فيسبوك"
              className={socialClass}
            >
              <Facebook className="size-4" />
            </a>
            <a
              href={company.social.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="إكس"
              className={socialClass}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href={company.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="إنستغرام"
              className={socialClass}
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={company.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="لينكد إن"
              className={socialClass}
            >
              <Linkedin className="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label="روابط الموقع">
          <h2 className="mb-4 text-[1.15rem] text-gold-deep">روابط الموقع</h2>
          <ul className="space-y-2.5 text-[15px] text-ink-soft">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-gold-deep">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="السياسات والضوابط">
          <h2 className="mb-4 text-[1.15rem] text-gold-deep">السياسات والضوابط</h2>
          <ul className="space-y-3.5 text-[15px] leading-7 text-ink-soft">
            {policyNav.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="transition-colors hover:text-gold-deep">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-[1.15rem] text-gold-deep">
            معلومات الإتصال بشركة الوصل الوطنية
          </h2>
          <ul className="space-y-4 text-[15px] text-ink-soft">
            <li>
              <a
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 leading-7 transition-colors hover:text-gold-deep"
              >
                <MapPin className="mt-1.5 size-4 shrink-0 text-gold-deep" />
                <span>{company.address}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 transition-colors hover:text-gold-deep"
              >
                <Mail className="size-4 shrink-0 text-gold-deep" />
                <span dir="ltr">{company.email}</span>
              </a>
            </li>
            <li className="figures flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-gold-deep" />
              <a
                href={`tel:${company.unified}`}
                className="transition-colors hover:text-gold-deep"
                dir="ltr"
              >
                {company.unified}
              </a>
              <span aria-hidden className="text-ink-soft">
                |
              </span>
              <a href={`tel:${company.toll}`} className="transition-colors hover:text-gold-deep">
                <span dir="ltr">{company.toll}</span>
                <span className="ms-1.5 text-[12.5px] text-ink-soft">مجاني</span>
              </a>
            </li>
            <li>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="figures flex items-center gap-3 transition-colors hover:text-gold-deep"
              >
                <MessageCircle className="size-4 shrink-0 text-gold-deep" />
                <span dir="ltr">{company.unified}</span>
                <span className="text-[12.5px] text-ink-soft">واتساب</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="figures shell flex flex-col gap-2 py-6 pb-24 md:pb-6 text-[13px] text-ink-soft md:flex-row md:items-center md:justify-between">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} {company.name}
          </p>
          <p className="md:me-14">تحت إشراف وتنظيم البنك المركزي السعودي</p>
        </div>
      </div>
    </footer>
  );
}
