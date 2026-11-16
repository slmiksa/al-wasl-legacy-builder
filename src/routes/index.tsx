import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Headset, Lightbulb, Scale, ShieldCheck, Waypoints } from "lucide-react";
import { Section, SectionTitle, Avatar, Portrait } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { StrategyPanel } from "@/components/site/blocks";
import {
  achievements,
  achievementsIntro,
  board,
  branchTeam,
  clients,
  heroIntro,
  management,
  pillars,
  stats,
  strategy,
  teamAchievements,
  officeImages,
} from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "شركة الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        name: "description",
        content:
          "شركة سعودية رائدة في تحصيل الديون منذ 2012، بفروع في جدة والرياض والدمام، تعمل تحت إشراف البنك المركزي السعودي.",
      },
      { property: "og:title", content: "شركة الوصل الوطنية لتحصيل ديون جهات التمويل" },
      {
        property: "og:description",
        content: "حلول تحصيل ديون موثوقة للأفراد والشركات والمؤسسات التمويلية في المملكة العربية السعودية.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const pillarIcons = [Scale, Lightbulb, Headset, Waypoints];

/** "1.2 مليار ريال" → ["1.2", "مليار ريال"] so the figure and its unit can be set at different sizes */
function splitFigure(value: string) {
  const m = value.match(/^([\d.,]+)\s*(.*)$/);
  return m ? [m[1], m[2]] : [value, ""];
}

function yearOf(text: string) {
  return text.match(/20\d\d(?:\s*[–-]\s*20\d\d)?/)?.[0] ?? "";
}

function Index() {
  const withImage = achievements.filter((a) => a.img);
  const recognitions = achievements.filter((a) => !a.img);
  // the total collected is the figure that matters most, so it leads; the rest follow in their order
  const headline = stats.find((s) => s.label.includes("التحصيل")) ?? stats[stats.length - 1];
  if (!headline) return null;
  const restStats = stats.filter((s) => s !== headline);
  const [headlineNum, headlineUnit] = splitFigure(headline.value);

  return (
    <>
      {/* ───────── hero ───────── */}
      <section className="hero-canvas relative overflow-hidden border-b border-line">
        <div aria-hidden className="lattice pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="rise">
            <p className="mb-6 inline-flex items-center gap-2 text-[14px] font-medium text-gold-deep">
              <ShieldCheck className="size-4" />
              تحت إشراف وتنظيم البنك المركزي السعودي
            </p>
            <h1 className="text-[2.2rem] leading-[1.45] text-ink sm:text-[2.7rem] lg:text-[3.35rem] lg:leading-[1.4]">
              الشركة الرائدة في المملكة لتحصيل الديون
            </h1>
            <p className="mt-6 max-w-[58ch] text-[15.5px] leading-9 text-muted-foreground md:text-[17px]">
              {heroIntro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="rounded-full bg-gold px-7 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-gold-deep"
              >
                تعرف على خدماتنا
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-ink/15 bg-card px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                تواصل معنا
              </Link>
            </div>

            <dl className="figures mt-12 grid max-w-lg grid-cols-3 border-t border-line pt-6">
              <div>
                <dt className="text-[12.5px] text-muted-foreground">التأسيس</dt>
                <dd className="mt-1 text-xl font-semibold text-ink">2012</dd>
              </div>
              <div className="border-s border-line ps-5">
                <dt className="text-[12.5px] text-muted-foreground">رأس المال</dt>
                <dd className="mt-1 text-xl font-semibold text-ink">
                  10 <span className="text-[13px] font-medium text-muted-foreground">ملايين ريال</span>
                </dd>
              </div>
              <div className="border-s border-line ps-5">
                <dt className="text-[12.5px] text-muted-foreground">الفروع</dt>
                <dd className="mt-1 text-[15px] font-semibold leading-8 text-ink">جدة، الرياض، الدمام</dd>
              </div>
            </dl>
          </div>

          <div className="relative pb-10 ps-0 sm:ps-10 lg:pb-14">
            <figure className="frame-in relative overflow-hidden rounded-[18px]">
              <img
                src={officeImages[0]}
                alt="مدخل مقر شركة الوصل الوطنية"
                className="aspect-[4/3.4] w-full object-cover"
                width={1148}
                height={859}
                fetchPriority="high"
              />
            </figure>
            <figure className="rise absolute bottom-0 start-0 w-[46%] overflow-hidden rounded-[14px] border-[5px] border-background shadow-photo [animation-delay:700ms] sm:w-[40%]">
              <img
                src={officeImages[1]}
                alt="أحد محصلي الديون في الوصل الوطنية أثناء العمل"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ───────── strategy ───────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_2fr] lg:gap-16">
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-[15px] font-semibold text-gold-deep">
              <span aria-hidden className="kicker-bar" />
              التوجه الاستراتيجي والثقافي
            </p>
            <h2 className="text-[1.25rem] font-semibold leading-[1.8] text-ink md:text-[1.45rem]">{strategy.intro}</h2>
          </Reveal>

          <StrategyPanel />
        </div>
      </Section>

      {/* ───────── pillars ───────── */}
      <Section muted>
        <SectionTitle
          kicker="حلول فعالة لتحصيل الديون لأعمالك"
          title="شريكك الموثوق به لتحصيل الديون"
          text="نهجنا الفريد لتحصيل الديون يعطي الأولوية لمصالحك وامتثالك للمعايير القانونية"
          action={
            <Link
              to="/services"
              className="inline-flex rounded-full border border-gold/40 px-6 py-2.5 text-[14.5px] font-medium text-gold-deep transition-colors hover:bg-gold hover:text-primary-foreground"
            >
              جميع الخدمات
            </Link>
          }
        />
        <Reveal className="mt-12 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = pillarIcons[i % pillarIcons.length] ?? Scale;
            return (
              <div
                key={p.title}
                className="bg-card p-7 md:p-8"
              >
                <Icon className="size-7 text-gold" strokeWidth={1.5} />
                <h3 className="mt-6 text-[1.05rem] text-ink">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-8 text-muted-foreground">{p.text}</p>
              </div>
            );
          })}
        </Reveal>
      </Section>

      {/* ───────── numbers ───────── */}
      <Section dark>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle light kicker="أرقامنا" title="قصة نجاحنا في تحصيل الديون" />
          <Reveal className="lg:text-end">
            <p className="text-[14px] text-on-dark/90">{headline.label}</p>
            <p className="figures mt-2 flex items-baseline gap-3 text-gold-soft lg:justify-end">
              <span className="text-[4.2rem] font-semibold leading-none md:text-[6rem]">{headlineNum}</span>
              <span className="display text-xl font-medium md:text-2xl">{headlineUnit}</span>
            </p>
          </Reveal>
        </div>
        <Reveal as="div" className="mt-14 grid grid-cols-2 border-t border-on-dark/15 sm:grid-cols-3 lg:grid-cols-5">
          {restStats.map((s, i) => {
            const [num, unit] = splitFigure(s.value);
            return (
              <div
                key={s.label}
                className={
                  "border-b border-on-dark/10 py-7 pe-4 lg:border-b-0 lg:pe-6 lg:pt-9" +
                  (i > 0 ? " lg:border-s lg:border-on-dark/10 lg:ps-6" : "")
                }
              >
                <p className="figures text-[2.2rem] font-semibold leading-none text-on-dark md:text-[2.75rem]">
                  {num}
                  {unit && <span className="ms-1 text-base text-on-dark/90">{unit}</span>}
                </p>
                <p className="mt-3 text-[14.5px] text-on-dark/90">{s.label}</p>
              </div>
            );
          })}
        </Reveal>
      </Section>

      {/* ───────── achievements ───────── */}
      <Section>
        <SectionTitle
          kicker="إنجازات شركة الوصل الوطنية"
          title="تقدير مستمر من شركائنا وعملائنا"
          text={achievementsIntro}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-[1.25fr_1fr]">
          {withImage.map((a, i) => (
            <Reveal
              key={a.text}
              delay={i * 60}
              as="article"
              className={i === 0 ? "soft-card overflow-hidden md:row-span-2" : "soft-card overflow-hidden"}
            >
              <img
                src={a.img ?? undefined}
                alt={a.title}
                loading="lazy"
                className={i === 0 ? "aspect-[4/3] w-full object-cover md:aspect-auto md:h-[520px]" : "aspect-[2/1] w-full object-cover object-top"}
              />
              <div className="p-6">
                <p className="figures text-[13px] font-medium text-gold-deep">{yearOf(a.text)}</p>
                <h3 className="mt-1 text-[1.05rem] text-ink">{a.title}</h3>
                <p className="mt-2 text-[14.5px] leading-8 text-muted-foreground">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="flex items-center gap-3 text-[1.15rem] text-ink">
              <Award className="size-5 text-gold" strokeWidth={1.6} />
              أوسمة وشهادات التقدير
            </h3>
            <ul className="mt-6 border-t border-line">
              {recognitions.map((r) => (
                <li key={r.text} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
                  <span className="figures pt-0.5 text-[14px] font-semibold text-gold-deep">{yearOf(r.text)}</span>
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{r.title}</p>
                    <p className="mt-1 text-[14.5px] leading-7 text-muted-foreground">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <h3 className="flex items-center gap-3 text-[1.15rem] text-ink">
              <Award className="size-5 text-gold" strokeWidth={1.6} />
              انجازات فريق شركة الوصل الوطنية
            </h3>
            <ul className="mt-6 border-t border-line">
              {teamAchievements.map((t) => (
                <li key={t} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
                  <span className="figures pt-0.5 text-[14px] font-semibold text-gold-deep">{yearOf(t)}</span>
                  <p className="text-[15px] leading-8 text-ink-soft">{t}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ───────── board ───────── */}
      <Section muted>
        <SectionTitle kicker="اعضاء مجلس الإدارة" title="قيادة تقود التميز" />
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
          {board.map((b, i) => (
            <Reveal key={b.name} delay={i * 60} as="article" className="flex flex-col border-t border-line pt-8">
              <Portrait src={b.img} name={b.name} className="w-[200px] md:w-[220px]" />
              <div className="mt-5">
                <h3 className="text-[1.1rem] text-ink">{b.name}</h3>
                <p className="text-[14px] font-medium text-gold-deep">{b.role}</p>
              </div>
              <blockquote className="relative mt-5 border-s-2 border-gold/50 ps-5 text-[15px] leading-8 text-muted-foreground">
                {b.quote}
              </blockquote>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───────── management ───────── */}
      <Section>
        <SectionTitle kicker="فريق الإدارة" title="خبرات متخصصة في كل إدارة" />
        <Reveal as="div" className="mt-12 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {management.map((m) => (
            <div key={m.name + m.role} className="flex items-center gap-4 border-b border-line py-5">
              <Avatar src={m.img} name={m.name} className="size-16 shrink-0" />
              <div>
                <h3 className="text-[15.5px] text-ink">{m.name}</h3>
                <p className="mt-0.5 text-[14px] leading-7 text-gold-deep">{m.role}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <h3 className="mt-14 text-[1.15rem] text-ink">إدارة الفروع</h3>
        <Reveal as="div" className="mt-4 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {branchTeam.map((m) => (
            <div key={m.name} className="flex items-center gap-4 border-b border-line py-5">
              <Avatar src={m.img} name={m.name} className="size-16 shrink-0" />
              <div>
                <h3 className="text-[15.5px] text-ink">{m.name}</h3>
                <p className="mt-0.5 text-[14px] leading-7 text-gold-deep">{m.role}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* ───────── clients ───────── */}
      <Section muted>
        <SectionTitle
          kicker="عملاؤنا"
          title="نفخر بثقة أبرز الجهات التمويلية والمصرفية"
          action={
            <Link
              to="/clients"
              className="inline-flex rounded-full border border-gold/40 px-6 py-2.5 text-[14.5px] font-medium text-gold-deep transition-colors hover:bg-gold hover:text-primary-foreground"
            >
              صفحة العملاء
            </Link>
          }
        />
        <Reveal as="div" className="mt-12 overflow-hidden rounded-[14px] border border-line bg-card">
          <ul className="-mb-px -me-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {clients.map((c) => (
              <li key={c.name} className="grid h-28 place-items-center border-b border-e border-line p-5">
                <img src={c.img} alt={c.name} loading="lazy" className="h-10 w-auto max-w-[72%] object-contain" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>
    </>
  );
}
