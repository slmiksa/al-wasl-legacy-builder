import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";

const socialClass =
  "grid size-10 place-items-center rounded-full border border-on-dark/15 text-on-dark/90 transition-colors hover:border-gold-soft hover:text-gold-soft";

export function Footer() {
  return (
    <footer className="surface-dark relative mt-20 overflow-hidden rounded-t-[28px] md:mt-28">
      <div aria-hidden className="h-[3px] w-full gold-rule" />

      {/* contact band */}
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col gap-8 border-b border-on-dark/10 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div className="max-w-xl">
            <h2 className="text-[1.45rem] leading-[1.6] text-on-dark md:text-[1.85rem]">
              لديك محفظة ديون متأخرة أو استفسار عن ملفك؟
            </h2>
            <p className="mt-3 text-[15px] leading-8 text-on-dark/90">
              تحدّث مع فريق خدمة العملاء عبر الهاتف أو الواتساب أو البريد الإلكتروني.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[15px] font-medium text-on-dark transition-colors hover:bg-gold-soft hover:text-ink"
            >
              <MessageCircle className="size-4" />
              تواصل عبر واتساب
            </a>
            <a
              href={`tel:${company.unified}`}
              className="figures inline-flex items-center gap-2 rounded-full border border-on-dark/20 px-6 py-3 text-[15px] font-medium text-on-dark transition-colors hover:border-gold-soft hover:text-gold-soft"
            >
              <Phone className="size-4" />
              <span dir="ltr">{company.unified}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.25fr]">
        <div>
          <Link to="/" className="inline-block" aria-label="الرئيسية">
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية"
              className="h-16 w-auto"
              width={128}
              height={112}
              loading="lazy"
            />
          </Link>
          <p className="mt-5 max-w-xs text-[14.5px] leading-8 text-on-dark/90">
            {company.name}، شركة سعودية تأسست عام 2012، وتعمل تحت إشراف وتنظيم البنك المركزي السعودي.
          </p>
          <div className="mt-6 flex items-center gap-2.5">
            <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك" className={socialClass}>
              <Facebook className="size-4" />
            </a>
            <a href={company.social.twitter} target="_blank" rel="noreferrer" aria-label="إكس" className={socialClass}>
              <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href={company.social.instagram} target="_blank" rel="noreferrer" aria-label="إنستغرام" className={socialClass}>
              <Instagram className="size-4" />
            </a>
            <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="لينكد إن" className={socialClass}>
              <Linkedin className="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label="روابط الموقع">
          <h2 className="mb-5 text-[15px] text-gold-soft">روابط الموقع</h2>
          <ul className="space-y-2.5 text-[14.5px] text-on-dark/90">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-on-dark">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="السياسات والضوابط">
          <h2 className="mb-5 text-[15px] text-gold-soft">السياسات والضوابط</h2>
          <ul className="space-y-3.5 text-[14.5px] leading-7 text-on-dark/90">
            {policyNav.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="transition-colors hover:text-on-dark">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-5 text-[15px] text-gold-soft">معلومات الإتصال بشركة الوصل الوطنية</h2>
          <ul className="space-y-4 text-[14.5px] text-on-dark/90">
            <li>
              <a href={company.mapUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 leading-7 transition-colors hover:text-on-dark">
                <MapPin className="mt-1.5 size-4 shrink-0 text-gold-soft" />
                <span>{company.address}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 transition-colors hover:text-on-dark">
                <Mail className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.email}</span>
              </a>
            </li>
            <li className="figures flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-gold-soft" />
              <a href={`tel:${company.unified}`} className="transition-colors hover:text-on-dark" dir="ltr">
                {company.unified}
              </a>
              <span aria-hidden className="text-on-dark/25">|</span>
              <a href={`tel:${company.toll}`} className="transition-colors hover:text-on-dark">
                <span dir="ltr">{company.toll}</span>
                <span className="ms-1.5 text-[12.5px] text-on-dark/90">مجاني</span>
              </a>
            </li>
            <li>
              <a href={company.whatsapp} target="_blank" rel="noreferrer" className="figures flex items-center gap-3 transition-colors hover:text-on-dark">
                <MessageCircle className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.unified}</span>
                <span className="text-[12.5px] text-on-dark/90">واتساب</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-on-dark/10">
        <div className="figures mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[13px] text-on-dark/90 md:flex-row md:items-center md:justify-between">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} {company.name}
          </p>
          <p>تحت إشراف وتنظيم البنك المركزي السعودي</p>
        </div>
      </div>
    </footer>
  );
}
