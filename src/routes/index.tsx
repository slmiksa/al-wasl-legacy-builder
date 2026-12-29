import { createFileRoute, Link } from "@tanstack/react-router";
import { Portrait, Scene, Section, SectionTitle } from "@/components/site/ui";
import { ClientMarquee, EventCard, StrategyStory } from "@/components/site/blocks";
import { Crescent, GoldMark, type Part } from "@/components/site/Mark";
import { Carousel, Count, InkedText, RisingWords } from "@/components/site/motion";
import { Cut } from "@/components/site/Img";
import { coverOf, eventItems } from "@/data/events";
import {
  achievements,
  achievementsIntro,
  board,
  branchTeam,
  heroIntro,
  management,
  officeImages,
  pillars,
  stats,
  teamAchievements,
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
        content:
          "حلول تحصيل ديون موثوقة للأفراد والشركات والمؤسسات التمويلية في المملكة العربية السعودية.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

/** "1.2 مليار ريال" → ["1.2", "مليار ريال"] so the figure and its unit can be set at different sizes */
function splitFigure(value: string) {
  const m = value.match(/^([\d.,]+)\s*(.*)$/);
  return m ? [m[1] ?? "", m[2] ?? ""] : [value, ""];
}

function yearOf(text: string) {
  return text.match(/20\d\d(?:\s*[–-]\s*20\d\d)?/)?.[0] ?? "";
}

function Index() {
  const withImage = achievements.filter((a) => a.img);
  const recognitions = achievements.filter((a) => !a.img);
  const total = stats.find((s) => s.label.includes("التحصيل"));
  const [totalNum = "", totalUnit] = splitFigure(total?.value ?? "");
  // staff counts are drawn one dot per person; the founding year and branches stay as figures
  const team = stats.filter((s) => /موظف|محامي/.test(s.label));
  const facts = stats.filter((s) => s !== total && !team.includes(s));
  const latest = eventItems.filter(coverOf).slice(0, 8);
  const people = [
    ...management.map((m) => ({ ...m, group: "فريق الإدارة" })),
    ...branchTeam.map((m) => ({ ...m, group: "إدارة الفروع" })),
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-paper">
        <div className="shell grid items-center lg:min-h-[max(38rem,calc(100svh-7.75rem))] lg:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10 pb-20 lg:py-16">
            <h1 className="text-[clamp(2.7rem,6vw,5.9rem)] leading-[1.28]">
              <RisingWords text="الشركة الرائدة في المملكة لتحصيل الديون" />
            </h1>
            <div className="after-title">
              <p className="mt-6 max-w-[42ch] text-[18px] text-ink-soft md:text-[22px]">
                تأسست عام 2012، بفروع في جدة والرياض والدمام، وتعمل تحت إشراف وتنظيم البنك المركزي
                السعودي.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-gold">
                  تواصل معنا
                </Link>
                <Link to="/services" className="btn btn-line">
                  تعرف على خدماتنا
                </Link>
              </div>
            </div>
          </div>
          <GoldMark className="mx-auto w-[min(88vw,26rem)] max-lg:order-first lg:-me-16 lg:w-[calc(100%+7rem)] lg:max-w-none" />
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="shell mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[24ch] text-[clamp(1.6rem,2.6vw,2.4rem)]">
            نفخر بثقة أبرز الجهات التمويلية والمصرفية
          </h2>
          <Link to="/clients" className="btn btn-line">
            صفحة العملاء
          </Link>
        </div>
        <ClientMarquee />
      </section>

      <section className="shell pb-20 md:pb-36">
        <div className="frame widen aspect-[4/3] md:aspect-[16/9]">
          <Cut src={officeImages[0] ?? ""} alt="مدخل مقر شركة الوصل الوطنية" />
        </div>
        <InkedText
          text={heroIntro}
          className="mt-16 max-w-[30em] text-[clamp(1.3rem,2.5vw,2.15rem)] leading-[1.95] font-medium md:mt-28"
        />
        <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3 md:mt-20">
          {[
            ["التأسيس", "2012"],
            ["رأس المال", "10 ملايين ريال"],
            ["الفروع", "جدة، الرياض، الدمام"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="display mt-1 text-[clamp(1.4rem,2.2vw,2rem)] font-semibold">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10">
          <Link to="/about" className="btn btn-gold">
            نبذة عن الوصل
          </Link>
        </div>
      </section>

      <StrategyStory />

      <Section>
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <SectionTitle
            title="شريكك الموثوق به لتحصيل الديون"
            text="حلول فعالة لتحصيل الديون لأعمالك"
          />
          <div>
            <p className="text-[18px] text-ink-soft">
              نهجنا الفريد لتحصيل الديون يعطي الأولوية لمصالحك وامتثالك للمعايير القانونية
            </p>
            <Link to="/services" className="btn btn-line mt-6">
              جميع الخدمات
            </Link>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {pillars.map((p, i) => (
            <li key={p.title} className="lift">
              <div className="group relative isolate flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-[1.25rem] bg-paper p-8 transition-colors duration-500 hover:text-on-dark">
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gold-fill transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:circle(0%_at_12%_12%)] group-hover:[clip-path:circle(160%_at_12%_12%)]"
                />
                <Crescent
                  part={(i % 3) as Part}
                  className="absolute -end-10 -top-10 size-48 text-gold transition-[rotate,color] duration-1000 ease-out group-hover:rotate-90 group-hover:text-gold-soft"
                />
                <h3 className="text-[1.6rem]">{p.title}</h3>
                <p className="mt-2 min-h-[8.5rem] text-[16px]">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section gold>
        <h2 className="text-[clamp(2rem,3.7vw,3.4rem)]">أرقامنا: قصة نجاحنا في تحصيل الديون</h2>
        <div className="mt-14 grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-14">
            <div>
              <p className="text-[20px]">{total?.label}</p>
              <p className="display flex flex-wrap items-baseline gap-x-5 font-semibold">
                <span className="text-[clamp(8rem,19vw,17rem)] leading-[1.05]">
                  <Count value={totalNum} />
                </span>
                <span className="text-[clamp(1.6rem,3vw,2.75rem)]">{totalUnit}</span>
              </p>
            </div>
            <dl className="flex gap-16">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="text-[18px]">{f.label}</dt>
                  <dd className="display text-[3.5rem] leading-tight font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid content-center gap-10">
            {team.map((s) => (
              <div key={s.label}>
                <p className="flex items-baseline gap-4">
                  <span className="display text-[3.5rem] leading-tight font-semibold">
                    <Count value={s.value} />
                  </span>
                  <span className="text-[18px]">{s.label}</span>
                </p>
                <div aria-hidden className="uncover mt-3 flex flex-wrap gap-1.5">
                  {Array.from({ length: Number(s.value) || 0 }, (_, n) => (
                    <span key={n} className="size-2.5 rounded-full bg-on-dark" />
                  ))}
                </div>
              </div>
            ))}
            <p>كل نقطة تمثل شخصًا في فريقنا.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionTitle
          title="إنجازات شركة الوصل الوطنية"
          text={
            <>
              <p className="font-semibold">تقدير مستمر من شركائنا وعملائنا</p>
              <p className="mt-2">{achievementsIntro}</p>
            </>
          }
        />
        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {withImage.map((a) => (
            <li key={a.text} className="lift group">
              <Scene src={a.img ?? ""} alt={a.title} className="border border-line" />
              <h3 className="mt-5 text-[1.4rem]">{a.title}</h3>
              <p className="mt-1 text-muted-foreground">{a.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-20 lg:grid-cols-2 lg:gap-16">
          <Awards
            title="أوسمة وشهادات التقدير"
            items={recognitions.map((r) => ({ title: r.title, text: r.text }))}
          />
          <Awards
            title="انجازات فريق شركة الوصل الوطنية"
            items={teamAchievements.map((text) => ({ text }))}
          />
        </div>
      </Section>

      <Section muted>
        <SectionTitle title="اعضاء مجلس الإدارة" text="قيادة تقود التميز" />
        <ul className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-3">
          {board.map((b) => (
            <li key={b.name} className="lift group">
              <Portrait src={b.img} name={b.name} />
              <h3 className="mt-6 text-[1.6rem]">{b.name}</h3>
              <p className="font-semibold text-gold-deep">{b.role}</p>
              <blockquote className="mt-3 text-[17px] text-muted-foreground">{b.quote}</blockquote>
            </li>
          ))}
        </ul>
      </Section>

      <div className="overflow-hidden py-20 md:py-36">
        <Carousel
          label="فريق الإدارة"
          heading={<SectionTitle title="فريق الإدارة" text="خبرات متخصصة في كل إدارة" />}
        >
          {people.map((m) => (
            <li key={m.name} className="group w-[62vw] max-w-[18.5rem] shrink-0 select-none">
              <Portrait src={m.img} name={m.name} />
              <h3 className="mt-5 text-[1.25rem]">{m.name}</h3>
              <p className="font-semibold text-gold-deep">{m.role}</p>
              <p className="text-[15px] text-muted-foreground">{m.group}</p>
            </li>
          ))}
        </Carousel>
      </div>

      <div className="overflow-hidden pb-20 md:pb-36">
        <Carousel
          label="الأنشطة والفعاليات"
          heading={
            <SectionTitle
              title="الأنشطة والفعاليات"
              action={
                <Link to="/events" className="btn btn-line">
                  جميع الفعاليات
                </Link>
              }
            />
          }
        >
          {latest.map((e, i) => (
            <li key={e.slug} className="w-[80vw] max-w-[26rem] shrink-0 select-none">
              <EventCard event={e} index={i} />
            </li>
          ))}
        </Carousel>
      </div>
    </>
  );
}

function Awards({ title, items }: { title: string; items: { title?: string; text: string }[] }) {
  return (
    <div>
      <h3 className="text-[1.8rem]">{title}</h3>
      <ul className="mt-6 border-t border-line">
        {items.map((a) => (
          <li
            key={a.text}
            className="grid grid-cols-[5rem_1fr] gap-5 border-b border-line py-6 transition-[padding] duration-500 hover:ps-4"
          >
            <span className="display text-[1.35rem] leading-snug font-semibold text-gold-deep">
              {yearOf(a.text)}
            </span>
            <div>
              {a.title && <p className="font-semibold">{a.title}</p>}
              <p className={a.title ? "text-muted-foreground" : undefined}>{a.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
