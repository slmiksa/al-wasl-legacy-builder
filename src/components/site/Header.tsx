import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, ChevronDown, Mail, MapPin } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const policiesRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onPolicyPage = policyNav.some((p) => pathname.startsWith(p.to));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    setPoliciesOpen(false);
  }, [pathname]);

  // close the policies menu on outside click or Escape
  useEffect(() => {
    if (!policiesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!policiesRef.current?.contains(e.target as Node)) setPoliciesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPoliciesOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [policiesOpen]);

  const navLink =
    "relative whitespace-nowrap px-2.5 py-2 text-[14px] font-medium text-ink-soft transition-colors hover:text-gold-deep 2xl:px-3.5";
  const activeLink =
    "relative whitespace-nowrap px-2.5 py-2 text-[14px] font-semibold text-gold-deep after:absolute after:inset-x-2.5 after:-bottom-[19px] after:h-[2px] after:rounded-full after:bg-gold 2xl:px-3.5";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-on-dark"
      >
        تخطي إلى المحتوى
      </a>

      {/* utility strip */}
      <div className="surface-dark hidden text-[12.5px] md:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-6 px-5">
          <a
            href={company.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-on-dark/70 transition-colors hover:text-gold-soft"
          >
            <MapPin className="size-3.5 text-gold-soft" />
            المقر الرئيسي: جدة، مركز الورود التجاري
          </a>
          <div className="flex items-center gap-5 text-on-dark/70">
            <a href={`tel:${company.unified}`} className="figures flex items-center gap-1.5 transition-colors hover:text-gold-soft">
              <Phone className="size-3.5" />
              <span dir="ltr">{company.unified}</span>
            </a>
            <a href={`tel:${company.toll}`} className="figures hidden items-center gap-1.5 transition-colors hover:text-gold-soft lg:flex">
              <span className="text-on-dark/45">الرقم المجاني</span>
              <span dir="ltr">{company.toll}</span>
            </a>
            <a href={`mailto:${company.email}`} className="hidden items-center gap-1.5 transition-colors hover:text-gold-soft lg:flex">
              <Mail className="size-3.5" />
              <span dir="ltr">{company.email}</span>
            </a>
            <span aria-hidden className="h-3.5 w-px bg-on-dark/20" />
            <Link to="/en" lang="en" className="font-medium text-gold-soft transition-colors hover:text-on-dark">
              English
            </Link>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-line bg-background/92 shadow-header backdrop-blur-lg"
            : "border-transparent bg-background",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 md:h-[84px]">
          <Link to="/" className="flex shrink-0 items-center" aria-label="الوصل الوطنية — الرئيسية">
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية لتحصيل ديون جهات التمويل"
              className="h-11 w-auto md:h-[52px]"
              width={128}
              height={112}
            />
          </Link>

          <nav aria-label="القائمة الرئيسية" className="hidden items-center 2xl:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={navLink}
                activeProps={{ className: activeLink }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div
              ref={policiesRef}
              className="relative"
              onMouseEnter={() => setPoliciesOpen(true)}
              onMouseLeave={() => setPoliciesOpen(false)}
            >
              <Button variant="unstyled" size="unstyled"
                type="button"
                aria-expanded={policiesOpen}
                aria-haspopup="true"
                onClick={() => setPoliciesOpen((v) => !v)}
                className={cn(onPolicyPage ? activeLink : navLink, "flex items-center gap-1")}
              >
                السياسات والضوابط
                <ChevronDown className={cn("size-3.5 transition-transform", policiesOpen && "rotate-180")} />
              </Button>
              {policiesOpen && (
                <div className="absolute end-0 top-full z-10 pt-3">
                  <div className="w-80 overflow-hidden rounded-xl border border-line bg-card shadow-menu">
                    {policyNav.map((p, i) => (
                      <Link
                        key={p.to}
                        to={p.to}
                        className={cn(
                          "block px-4 py-3.5 text-[14px] leading-7 text-ink-soft transition-colors hover:bg-paper hover:text-gold-deep",
                          i > 0 && "border-t border-line",
                        )}
                      >
                        {p.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-gold-deep sm:inline-flex"
            >
              تواصل عبر واتساب
            </a>
            <Button variant="unstyled" size="unstyled"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-gold 2xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
        {open && (
          <div className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-background md:h-[calc(100dvh-84px)] 2xl:hidden">
            <nav aria-label="قائمة الجوال" className="mx-auto max-w-7xl px-5 pb-16 pt-4">
              <ul>
                {nav.map((n) => (
                  <li key={n.to} className="border-b border-line">
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="display flex items-center justify-between py-4 text-[17px] font-medium text-ink"
                      activeProps={{ className: "display flex items-center justify-between py-4 text-[17px] font-semibold text-gold-deep" }}
                      activeOptions={{ exact: n.to === "/" }}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[13px] font-medium text-gold-deep">السياسات والضوابط</p>
              <ul className="mt-2">
                {policyNav.map((p) => (
                  <li key={p.to}>
                    <Link
                      to={p.to}
                      onClick={() => setOpen(false)}
                      className="block py-2.5 text-[15px] leading-7 text-muted-foreground transition-colors hover:text-gold-deep"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gold px-5 py-3 text-center text-[15px] font-medium text-primary-foreground"
                >
                  تواصل عبر واتساب
                </a>
                <a
                  href={`tel:${company.unified}`}
                  className="figures rounded-full border border-line px-5 py-3 text-center text-[15px] font-medium text-ink"
                >
                  اتصل <span dir="ltr">{company.unified}</span>
                </a>
              </div>
              <Link
                to="/en"
                lang="en"
                onClick={() => setOpen(false)}
                className="mt-6 inline-block text-sm font-medium text-gold-deep"
              >
                English
              </Link>
            </nav>
          </div>
        )}
      </header>

    </>
  );
}
