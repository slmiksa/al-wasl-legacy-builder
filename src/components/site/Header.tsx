import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { company, nav, policyNav } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [policiesOpen, setPoliciesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  const linkClass =
    "relative py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-gold";

  return (
    <>
      <div className="surface-dark hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 text-[12px]">
          <div className="flex items-center gap-5">
            <a href={`tel:${company.unified}`} className="flex items-center gap-2 hover:text-gold-soft">
              <Phone className="size-3.5 text-gold-soft" />
              <span>الرقم الموحد {company.unified}</span>
            </a>
            <a href={`tel:${company.toll}`} className="hidden lg:flex items-center gap-2 hover:text-gold-soft">
              <span>الرقم المجاني {company.toll}</span>
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a href={`mailto:${company.email}`} className="hover:text-gold-soft">
              {company.email}
            </a>
            <Link to="/en" className="rounded-sm border border-white/25 px-2.5 py-1 hover:border-gold-soft hover:text-gold-soft">
              English
            </Link>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md transition-shadow",
          scrolled && "shadow-[0_6px_28px_-18px_rgba(17,17,17,0.55)]",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية لتحصيل ديون جهات التمويل"
              className="h-12 w-auto md:h-14"
              width={128}
              height={112}
            />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={linkClass}
                activeProps={{ className: "text-gold after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-gold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setPoliciesOpen(true)}
              onMouseLeave={() => setPoliciesOpen(false)}
            >
              <button className={cn(linkClass, "flex items-center gap-1")} type="button">
                السياسات والضوابط
                <ChevronDown className="size-3.5" />
              </button>
              {policiesOpen && (
                <div className="absolute end-0 top-full w-72 rounded-md border border-border bg-card p-2 shadow-xl">
                  {policyNav.map((p) => (
                    <Link
                      key={p.to}
                      to={p.to}
                      className="block rounded px-3 py-2 text-[13px] text-ink-soft transition-colors hover:bg-accent hover:text-gold-deep"
                    >
                      {p.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-md bg-gold px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-gold-deep md:inline-flex"
            >
              تواصل عبر واتساب
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="القائمة"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-ink xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 top-0 z-40 overflow-y-auto bg-background pt-24 xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 pb-16">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-base text-ink transition-colors hover:text-gold"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
            {policyNav.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-sm text-muted-foreground transition-colors hover:text-gold"
              >
                {p.label}
              </Link>
            ))}
            <Link
              to="/en"
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 text-sm text-muted-foreground"
            >
              English
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
