import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown, Globe } from "lucide-react";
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

  const pillLink =
    "whitespace-nowrap rounded-full px-3 py-2 text-[12.5px] font-medium leading-none text-ink-soft transition-all hover:bg-background hover:text-gold-deep";

  return (
    <>
      <header className="sticky top-0 z-50 pt-3 md:pt-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4">
          {/* logo */}
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية لتحصيل ديون جهات التمويل"
              className="h-11 w-auto md:h-14"
              width={128}
              height={112}
            />
          </Link>

          {/* floating pill nav */}
          <nav
            className={cn(
              "hidden items-center gap-0.5 rounded-full border border-gold/15 bg-secondary/80 p-1.5 backdrop-blur-xl transition-shadow xl:flex",
              scrolled && "shadow-[0_14px_40px_-26px_rgba(110,89,38,0.85)]",
            )}
          >
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={pillLink}
                activeProps={{
                  className:
                    "whitespace-nowrap rounded-full bg-background px-3 py-2 text-[12.5px] font-semibold leading-none text-gold-deep shadow-[0_6px_18px_-10px_rgba(110,89,38,0.8)]",
                }}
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
              <button className={cn(pillLink, "flex items-center gap-1")} type="button">
                <span className="whitespace-nowrap">السياسات والضوابط</span>
                <ChevronDown className="size-3.5" />
              </button>
              {policiesOpen && (
                <div className="absolute end-0 top-full w-72 rounded-2xl border border-gold/15 bg-card p-2 shadow-2xl">
                  {policyNav.map((p) => (
                    <Link
                      key={p.to}
                      to={p.to}
                      className="block rounded-xl px-3 py-2 text-[13px] text-ink-soft transition-colors hover:bg-accent hover:text-gold-deep"
                    >
                      {p.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* utility side */}
          <div className="flex items-center gap-2">
            <Link
              to="/en"
              className="hidden items-center gap-2 rounded-full border border-gold/20 bg-secondary/80 px-4 py-2 text-[12px] font-semibold text-gold-deep backdrop-blur-xl transition-colors hover:bg-background md:inline-flex xl:hidden 2xl:inline-flex"
            >
              <Globe className="size-3.5" />
              English
            </Link>
            <a
              href={`tel:${company.unified}`}
              className="hidden items-center gap-2 rounded-full border border-gold/20 bg-secondary/80 px-4 py-2 text-[12px] font-semibold text-ink-soft backdrop-blur-xl transition-colors hover:text-gold-deep 2xl:inline-flex"
              dir="ltr"
            >
              <Phone className="size-3.5 text-gold" />
              {company.unified}
            </a>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-[13px] font-medium text-primary-foreground shadow-[0_16px_34px_-20px_rgba(151,124,59,1)] transition-colors hover:bg-gold-deep md:inline-flex"
            >
              تواصل عبر واتساب
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="القائمة"
              className="inline-flex size-11 items-center justify-center rounded-full border border-gold/20 bg-secondary/80 text-ink backdrop-blur-xl xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 top-0 z-40 overflow-y-auto bg-background/97 pt-28 backdrop-blur-xl xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1.5 px-5 pb-16">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl bg-secondary/70 px-5 py-4 text-base text-ink transition-colors hover:text-gold"
                activeProps={{ className: "text-gold-deep font-semibold" }}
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
                className="rounded-2xl px-5 py-3.5 text-sm text-muted-foreground transition-colors hover:text-gold"
              >
                {p.label}
              </Link>
            ))}
            <Link
              to="/en"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full border border-gold/25 px-5 py-3 text-center text-sm font-semibold text-gold-deep"
            >
              English
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
