import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";

// on wide screens the logo is the way home and contact is the button
const barNav = nav.filter((n) => n.to !== "/" && n.to !== "/contact");

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onPolicyPage = policyNav.some((p) => pathname.startsWith(p.to));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // close menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    document.getElementById("policies-menu")?.hidePopover?.();
  }, [pathname]);

  // the full-screen menu closes on Escape, and when the window grows past its breakpoint
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const item =
    "nav-link whitespace-nowrap py-2 text-[16px] font-medium underline-offset-[0.6em] decoration-2 transition-colors hover:text-gold-deep";
  const activeItem = "text-gold-deep underline";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
      >
        تخطي إلى المحتوى
      </a>

      <div className="hidden bg-background text-[13.5px] md:block">
        <div className="shell flex items-center justify-between gap-6 border-b border-line py-2 text-ink-soft">
          <a
            href={company.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-gold-deep"
          >
            المقر الرئيسي: جدة، مركز الورود التجاري
          </a>
          <div className="figures flex items-center gap-7">
            <a href={`tel:${company.unified}`} className="hover:text-gold-deep">
              الرقم الموحد <span dir="ltr">{company.unified}</span>
            </a>
            <a href={`tel:${company.toll}`} className="hidden hover:text-gold-deep lg:inline">
              الرقم المجاني <span dir="ltr">{company.toll}</span>
            </a>
            <a
              href={`mailto:${company.email}`}
              className="hidden hover:text-gold-deep lg:inline"
              dir="ltr"
            >
              {company.email}
            </a>
            <Link to="/en" lang="en" className="font-semibold text-gold-deep hover:text-ink">
              English
            </Link>
          </div>
        </div>
      </div>

      <header className="site-header sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur-xl">
        <div className="shell flex h-20 items-center justify-between gap-5">
          <Link
            to="/"
            className="shrink-0 text-gold"
            aria-label="شركة الوصل الوطنية لتحصيل ديون جهات التمويل، الصفحة الرئيسية"
          >
            <span className="logo-mask block h-[58px]" />
          </Link>

          <nav
            aria-label="القائمة الرئيسية"
            className="hidden items-center gap-x-7 xl:flex 2xl:gap-x-9"
          >
            {barNav.map((n) => (
              <Link key={n.to} to={n.to} className={item} activeProps={{ className: activeItem }}>
                {n.label}
              </Link>
            ))}
            <button
              type="button"
              popoverTarget="policies-menu"
              className={`${item} flex cursor-pointer items-center gap-1 ${onPolicyPage ? activeItem : ""}`}
              style={{ anchorName: "--policies" }}
            >
              السياسات والضوابط
              <ChevronDown className="size-4" />
            </button>
            <div
              id="policies-menu"
              popover="auto"
              className="inset-auto m-0 mt-3 w-80 rounded-lg bg-card p-2 text-ink shadow-menu [position-area:block-end_span-inline-start]"
              style={{ positionAnchor: "--policies" }}
            >
              {policyNav.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  className="block rounded px-4 py-3 text-[15px] leading-7 font-medium hover:bg-paper"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </nav>

          <Link to="/contact" className="btn btn-gold hidden xl:inline-flex">
            تواصل معنا
          </Link>

          <Button
            variant="unstyled"
            size="unstyled"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="btn btn-line rounded-full px-5 text-[15px] font-semibold xl:hidden [&_svg]:size-5"
          >
            {open ? <X /> : <Menu />}
            {open ? "إغلاق" : "القائمة"}
          </Button>
        </div>

        {open && (
          <div
            id="mobile-menu"
            data-lenis-prevent
            className="absolute bg-background inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto xl:hidden"
          >
            <nav aria-label="القائمة الرئيسية" className="shell pt-4 pb-24">
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="display block py-2 text-[1.6rem] font-semibold"
                      activeProps={{ className: "text-gold-deep" }}
                      activeOptions={{ exact: n.to === "/" }}
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-8 font-semibold text-gold-deep">السياسات والضوابط</p>
              <ul className="mt-1">
                {policyNav.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} onClick={() => setOpen(false)} className="block py-2">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold"
                >
                  تواصل عبر واتساب
                </a>
                <a href={`tel:${company.unified}`} className="figures btn btn-line">
                  اتصل <span dir="ltr">{company.unified}</span>
                </a>
                <Link to="/en" lang="en" onClick={() => setOpen(false)} className="btn btn-line">
                  English
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
