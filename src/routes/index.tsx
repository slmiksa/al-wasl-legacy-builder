import { createFileRoute, Link } from "@tanstack/react-router";
import { Section, SectionTitle, BrandFrame, Avatar } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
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
  company,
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

function Index() {
  return (
    <>
      <section className="hero-canvas relative overflow-hidden">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-card/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-gold-deep backdrop-blur">
              <span className="size-1.5 rounded-full bg-gold" />
              تحت إشراف وتنظيم البنك المركزي السعودي
            </p>
            <h1 className="text-3xl font-extrabold leading-[1.45] text-ink md:text-[3.1rem]">
              الشركة الرائدة في المملكة
              <br />
              <span className="gold-text">لتحصيل الديون</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-9 text-muted-foreground md:text-base">{heroIntro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[0_20px_44px_-22px_rgba(151,124,59,1)] transition-colors hover:bg-gold-deep"
              >
                تعرف على خدماتنا
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-gold/25 bg-card/70 px-7 py-3.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-gold hover:text-gold-deep"
              >
                تواصل معنا
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative grid place-items-center">
            <div aria-hidden className="absolute inset-0 grid place-items-center">
              <div className="spin-very-slow relative size-[300px] md:size-[430px]">
                {[0, 18, 36, 54].map((deg) => (
                  <span
                    key={deg}
                    className="absolute inset-0 rounded-[2.5rem] border border-gold/20"
                    style={{ transform: `rotate(${deg}deg)` }}
                  />
                ))}
              </div>
            </div>
            <img
              src={company.logo}
              alt="شعار شركة الوصل الوطنية لتحصيل ديون جهات التمويل"
              className="float-slow relative w-48 md:w-72"
              width={512}
              height={446}
            />
          </Reveal>
        </div>
      </section>


      <Section>
        <SectionTitle kicker="التوجه الاستراتيجي والثقافي" title={strategy.intro} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal className="rounded-xl border border-border bg-card p-8">
            <h3 className="text-lg text-gold">رؤيتنا</h3>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{strategy.vision}</p>
          </Reveal>
          <Reveal delay={90} className="rounded-xl border border-border bg-card p-8">
            <h3 className="text-lg text-gold">أهدافنا</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {strategy.goals.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180} className="rounded-xl border border-border bg-card p-8">
            <h3 className="text-lg text-gold">رسالتنا</h3>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{strategy.mission}</p>
          </Reveal>
        </div>
      </Section>

      <Section muted>
        <SectionTitle
          kicker="حلول فعالة لتحصيل الديون لأعمالك"
          title="شريكك الموثوق به لتحصيل الديون"
          text="نهجنا الفريد لتحصيل الديون يعطي الأولوية لمصالحك وامتثالك للمعايير القانونية"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="rounded-xl border border-border bg-card p-7">
              <span className="grid size-10 place-items-center rounded-md bg-accent text-sm font-semibold text-gold-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-base text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-8 text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark>
        <SectionTitle light kicker="أرقامنا" title="قصة نجاحنا في تحصيل الديون" />
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 60} className="rounded-xl border border-white/10 p-6 text-center">
              <p className="text-xl font-semibold text-gold-soft md:text-2xl">{s.value}</p>
              <p className="mt-2 text-xs text-white/65">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle kicker="إنجازات شركة الوصل الوطنية" title="تقدير مستمر من شركائنا وعملائنا" text={achievementsIntro} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.text} delay={(i % 3) * 80} className="overflow-hidden rounded-xl border border-border bg-card">
              {a.img ? (
                <img src={a.img} alt={a.title} loading="lazy" className="h-52 w-full object-cover" />
              ) : (
                <BrandFrame className="h-52 w-full" />
              )}
              <div className="p-6">
                <h3 className="text-base text-gold">{a.title}</h3>
                <p className="mt-3 text-sm leading-8 text-muted-foreground">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mt-16 text-lg text-ink">انجازات فريق شركة الوصل الوطنية</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {teamAchievements.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 60} className="rounded-lg border border-border bg-secondary p-5 text-sm leading-8 text-muted-foreground">
              {t}
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section muted>
        <SectionTitle kicker="اعضاء مجلس الإدارة" title="قيادة تقود التميز" center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {board.map((b, i) => (
            <Reveal key={b.name} delay={i * 90} className="rounded-xl border border-border bg-card p-8 text-center">
              <Avatar src={b.img} name={b.name} className="mx-auto size-28" />
              <h3 className="mt-5 text-base text-ink">{b.name}</h3>
              <p className="mt-1 text-sm text-gold">{b.role}</p>
              <p className="mt-4 text-sm leading-8 text-muted-foreground">{b.quote}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionTitle kicker="فريق الإدارة" title="خبرات متخصصة في كل إدارة" center />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {management.map((m, i) => (
            <Reveal key={m.name + m.role} delay={(i % 3) * 70} className="flex items-center gap-4 rounded-xl border border-border bg-card p-6">
              <Avatar src={m.img} name={m.name} className="size-16 shrink-0" />
              <div>
                <h3 className="text-sm text-ink">{m.name}</h3>
                <p className="mt-1 text-xs text-gold">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mt-16 text-lg text-ink">إدارة الفروع</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {branchTeam.map((m, i) => (
            <Reveal key={m.name} delay={i * 80} className="flex items-center gap-4 rounded-xl border border-border bg-card p-6">
              <Avatar src={m.img} name={m.name} className="size-16 shrink-0" />
              <div>
                <h3 className="text-sm text-ink">{m.name}</h3>
                <p className="mt-1 text-xs text-gold">{m.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionTitle kicker="عملاؤنا" title="نفخر بثقة أبرز الجهات التمويلية والمصرفية" center />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((c, i) => (
            <Reveal key={c.name} delay={(i % 6) * 50} className="grid h-24 place-items-center rounded-lg border border-border bg-card p-4">
              <img src={c.img} alt={c.name} loading="lazy" className="max-h-14 w-auto object-contain" />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
