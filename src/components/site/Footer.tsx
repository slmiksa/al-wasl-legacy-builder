import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";

export function Footer() {
  return (
    <footer className="surface-dark relative mt-24 overflow-hidden rounded-t-[2.5rem]">
      <div className="h-px w-full gold-rule" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1.4fr]">
        <div>
          <Link to="/" className="inline-block">
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية"
              className="h-20 w-auto"
              width={128}
              height={112}
              loading="lazy"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/80">
            {company.name} — شركة سعودية تعمل تحت إشراف وتنظيم البنك المركزي السعودي.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={company.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold-soft hover:text-gold-soft">
              <Facebook className="size-4" />
            </a>
            <a href={company.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold-soft hover:text-gold-soft">
              <span className="text-sm font-semibold">𝕏</span>
            </a>
            <a href={company.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold-soft hover:text-gold-soft">
              <Instagram className="size-4" />
            </a>
            <a href={company.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold-soft hover:text-gold-soft">
              <Linkedin className="size-4" />
            </a>
          </div>
        </div>

        <nav className="text-sm">
          <h2 className="mb-4 text-base font-semibold text-gold-soft">روابط الموقع</h2>
          <ul className="space-y-2.5 text-white/75">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-gold-soft">
                  {n.label}
                </Link>
              </li>
            ))}
            {policyNav.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="transition-colors hover:text-gold-soft">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="mb-4 text-base font-semibold text-gold-soft">معلومات الإتصال بشركة الوصل الوطنية</h2>
          <ul className="space-y-3.5 text-white/75">
            <li>
              <a href={company.mapUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 leading-7 transition-colors hover:text-gold-soft">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-soft" />
                <span>{company.address}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 transition-colors hover:text-gold-soft">
                <Mail className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${company.unified}`} className="flex items-center gap-3 transition-colors hover:text-gold-soft">
                <Phone className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.unified}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${company.toll}`} className="flex items-center gap-3 transition-colors hover:text-gold-soft">
                <Phone className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.toll}</span>
              </a>
            </li>
            <li>
              <a href={company.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-gold-soft">
                <MessageCircle className="size-4 shrink-0 text-gold-soft" />
                <span dir="ltr">{company.unified}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-xs text-white/55">
          جميع الحقوق محفوظة © {new Date().getFullYear()} {company.name}
        </p>
      </div>
    </footer>
  );
}
