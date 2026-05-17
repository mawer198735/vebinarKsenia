import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Menu, X, Send, Instagram } from "lucide-react";
import { CodeRain } from "@/components/code-rain";
import nailsBadge from "@/assets/badge-nails.svg";
import crownBadge from "@/assets/badge-crown.svg";
import authorKsenia from "@/assets/author-ksenia.png";
import reviewDiana from "@/assets/review-diana.jpg";
import reviewNatalya from "@/assets/review-natalya.jpg";
import reviewOlga from "@/assets/review-olga.jpg";
import reviewNadezhda from "@/assets/review-nadezhda.jpg";
import reviewZhenya from "@/assets/review-zhenya.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { href: "#audience", label: "для кого" },
  { href: "#program", label: "программа" },
  { href: "#pricing", label: "тарифы" },
  { href: "#author", label: "автор" },
  { href: "#reviews", label: "отзывы" },
  { href: "#faq", label: "FAQ" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-gradient-brand sticky top-0 z-50 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-10 lg:px-16">
        <a href="#top" className="font-serif text-base font-semibold tracking-tight sm:text-lg">
          girlsvibecode
        </a>

        <nav className="hidden items-center gap-6 text-[13px] font-medium md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="opacity-90 transition hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#pricing"
            className="hidden rounded-full bg-white px-4 py-1.5 text-[13px] font-semibold text-foreground transition hover:opacity-90 sm:inline-flex"
          >
            Забронировать →
          </a>
          <button
            type="button"
            aria-label="Меню"
            className="md:hidden inline-flex items-center justify-center rounded-full bg-white/20 p-2"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/20 bg-gradient-brand">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium text-white/95 hover:bg-white/10"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-foreground"
            >
              Забронировать →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function SectionLabel({ num, text }: { num: string; text: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-foreground/55">
      <span className="text-gradient-brand font-semibold">// {num}</span>
      <span className="bg-gradient-brand h-px w-10 opacity-60" />
      <span>{text}</span>
    </div>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-3.5rem)] items-center overflow-hidden bg-cream"
    >
      <CodeRain containerRef={sectionRef} />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
        <span className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-cream px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
          <span className="bg-gradient-brand h-1.5 w-1.5 animate-pulse rounded-full" />
          Живые вебинары · 5 и 6 июня
        </span>

        <h1 className="mt-6 font-serif text-[clamp(2.25rem,6.5vw,5.5rem)] leading-[1.04] tracking-tight">
          <span className="text-gradient-brand">Claude&nbsp;Code:</span>{" "}
          базовый&nbsp;минимум
          <br />и роскошный&nbsp;максимум
        </h1>

        <p className="mt-6 max-w-2xl text-base text-foreground/70 sm:text-lg md:text-xl">
          Слишком сложно, нет времени, не для тебя — знакомо?{" "}
          <span className="bg-mint-soft px-1">Два вебинара</span> чтобы это исправить.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="#pricing"
            className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_oklch(0.66_0.25_350_/_55%)] transition hover:-translate-y-0.5 sm:px-7 sm:py-4"
          >
            Записаться на вебинары →
          </a>
          <a
            href="#guide"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-foreground/60 sm:px-7 sm:py-4"
          >
            Получить бесплатный гайд
          </a>
        </div>

      </div>
    </section>
  );
}

// scroll-driven progress hook (0..1 while element is in viewport)
function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const prog = 1 - (r.top + r.height / 2) / vh;
        setP(Math.max(0, Math.min(1, prog)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
  return p;
}

function Audience() {
  const items = [
    {
      n: "01",
      t: "Не понятно, как начать",
      d: "Есть проект или идея — бот, лендинг, автоматизация — но непонятно, как к нему подойти.",
    },
    {
      n: "02",
      t: "Пробовала, но застряла",
      d: "Открывала Claude Code, Cursor. Сломалось на установке, запуталась в контексте, непонятно что дальше. Закрыла и не возвращалась.",
    },
    {
      n: "03",
      t: "Зависишь от исполнителей",
      d: "Маркетолог, продакт, коуч, методист или предприниматель — для каждой своей идеи нужно искать разработчика, дизайнера, SMM.",
    },
    {
      n: "04",
      t: "Это не для меня",
      d: "Снова откладываешь. Слишком сложно, нет времени, не для тебя — пока коллеги пилят проекты, ты наблюдаешь.",
    },
  ];
  return (
    <section id="audience" className="bg-white border-t border-foreground/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <SectionLabel num="03" text="Для кого" />
        <div className="mt-10 grid gap-x-12 gap-y-8 sm:gap-x-16 sm:gap-y-10 md:grid-cols-2">
          {items.map((it) => (
            <div key={it.n} className="flex gap-4 sm:gap-5">
              <div className="text-gradient-brand shrink-0 font-mono text-2xl font-bold">{it.n}</div>
              <div>
                <h3 className="font-serif text-xl leading-tight sm:text-2xl">{it.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/70 sm:text-base">
                  {it.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const before = [
    "Зависишь от разработчиков и дизайнеров",
    "Объясняешь задачу по кругу — и всё равно не то",
    "Простые задачи копятся неделями",
    "Смотришь на чужие проекты и думаешь: мне так не сделать",
  ];
  const after = [
    "Делаешь сама: боты, лендинги, автоматизации",
    "AI выдаёт то что нужно — потому что ты знаешь как ставить задачу",
    "90% задач которые раньше отдавала — закрываешь сама",
    "Коллеги удивляются — ты это сама сделала?",
  ];
  return (
    <section className="bg-cream relative border-t border-foreground/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <SectionLabel num="04" text="От «нужен разработчик» к «сделала сама»" />
        <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
          <div className="bg-cream rounded-3xl p-6 ring-1 ring-foreground/10 sm:p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-foreground/55">
              // сейчас
            </div>
            <ul className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              {before.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 text-[15px] leading-snug text-foreground/80 sm:text-base"
                >
                  <span className="term-chip term-chip--err mt-0.5">
                    <span aria-hidden>✗</span> error
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-brand rounded-3xl p-6 text-white sm:p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-white/80">
              // после
            </div>
            <ul className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
              {after.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] leading-snug sm:text-base">
                  <span className="term-chip term-chip--ok-dark mt-0.5">
                    <span aria-hidden>✓</span> ok
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

type ProgramItem = { n: string; t: string };

function ProgramCard({
  badge,
  badgeAlt,
  num,
  title,
  date,
  intro,
  items,
  bonus,
  bonusIcon = "🎁",
  bonusLabel = "Бонус",
  badgeClass = "",
}: {
  badge: string;
  badgeAlt: string;
  num: string;
  title: string;
  date: string;
  intro: string;
  items: ProgramItem[];
  bonus: React.ReactNode;
  bonusIcon?: string;
  bonusLabel?: string;
  badgeClass?: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const p = useScrollProgress(cardRef);
  return (
    <article ref={cardRef} className="bg-cream relative flex h-full flex-col rounded-3xl p-6 ring-1 ring-foreground/10 sm:p-10">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-foreground/55">
        <span className="bg-gradient-brand inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white">
          {num}
        </span>
        <span>Вебинар {num}</span>
        <span className="h-px flex-1 bg-foreground/15" />
        <span className="text-gradient-brand tracking-wider">Claude Code</span>
      </div>
      <div className="mt-2 font-mono text-[11px] text-foreground/55">{date}</div>

      <div
        className={`pointer-events-none absolute top-12 right-4 h-24 w-24 sm:top-14 sm:right-6 sm:h-28 sm:w-28 ${badgeClass}`}
      >
        <div
          className="relative w-full h-full"
          style={
            badgeClass === "badge-crown"
              ? {
                  transform: `rotate(${Math.sin(p * Math.PI * 3) * 4}deg)`,
                  transformOrigin: "50% 85%",
                  transition: "transform 0.2s ease-out",
                }
              : undefined
          }
        >
          <img
            src={badge}
            alt={badgeAlt}
            loading="lazy"
            width={512}
            height={512}
            className="w-full h-full object-contain drop-shadow-xl"
          />

          {/* Nails: brush sweeps across, painting sparkles appear */}
          {badgeClass === "badge-nails" && (
            <>
              <div
                className="absolute text-2xl sm:text-3xl"
                style={{
                  left: `${10 + p * 70}%`,
                  top: `${22 - Math.sin(p * Math.PI * 4) * 4}%`,
                  transform: `rotate(${-20 + p * 30}deg)`,
                  transition: "left 0.2s linear, top 0.2s linear, transform 0.2s linear",
                  filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))",
                }}
                aria-hidden
              >
                🖌️
              </div>
              <div
                className="absolute text-xs"
                style={{
                  left: `${15 + p * 60}%`,
                  top: "55%",
                  opacity: p > 0.15 ? 0.9 : 0,
                  transition: "opacity 0.3s, left 0.2s linear",
                }}
                aria-hidden
              >
                ✨
              </div>
            </>
          )}

          {/* Crown girl: tiny critical brow-raise sparkle that pulses with scroll */}
          {badgeClass === "badge-crown" && (
            <div
              className="absolute -top-1 right-2 text-sm"
              style={{
                opacity: 0.4 + Math.abs(Math.sin(p * Math.PI * 3)) * 0.6,
                transform: `translateY(${-Math.abs(Math.sin(p * Math.PI * 3)) * 4}px)`,
                transition: "transform 0.2s ease-out, opacity 0.2s",
              }}
              aria-hidden
            >
              ✨
            </div>
          )}
        </div>
      </div>

      <h3 className="mt-5 font-serif text-2xl leading-tight sm:mt-6 sm:text-4xl">{title}</h3>

      <div className="border-magenta mt-5 border-l-4 pl-4 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
        {intro}
      </div>

      <div className="mt-6 sm:mt-7 flex-1">
        <div className="font-mono text-[11px] uppercase tracking-widest text-foreground/55">
          // программа
        </div>
        <ol className="mt-3 divide-y divide-foreground/10 sm:mt-4">
          {items.map((it) => (
            <li key={it.n} className="flex gap-4 py-3 text-[14px] leading-snug sm:text-[15px]">
              <span className="text-gradient-brand pt-0.5 font-mono text-xs font-bold">{it.n}</span>
              <span>{it.t}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-auto pt-6">
        <div className="bg-mint-soft rounded-2xl p-4 text-sm leading-relaxed ring-1 ring-foreground/10">
          {bonusIcon} <span className="font-semibold">{bonusLabel}:</span> {bonus}
        </div>
      </div>
    </article>
  );
}

function Program() {
  const w1: ProgramItem[] = [
    { n: "01", t: "Как добиться, чтобы нейросеть выдавала результаты, заточенные под тебя" },
    { n: "02", t: "Как хранить и переносить контекст чтобы не объяснять AI одно и то же в каждом новом чате" },
    { n: "03", t: "Как автоматизировать ключевые повторяющиеся процессы при помощи Skills" },
    { n: "04", t: "Как настроить среду один раз и работать спокойно — Claude Code, Obsidian, Cursor" },
    { n: "05", t: "Базовая структура работы с Claude Code — последовательность которая повторяется в каждом проекте" },
    { n: "06", t: "Демо: как собрать Skills" },
  ];
  const w2: ProgramItem[] = [
    { n: "01", t: "Как организовать процесс от генерации идей до деплоя — понятным языком" },
    { n: "02", t: "Обсуждение нюансов процесса разработки и безопасности — чтобы не сломать проект и не потерять данные" },
    { n: "03", t: "Как использовать продвинутые команды Claude Code и Skills для разработки" },
    { n: "04", t: "Подход к AI-разработке — повторяемая система, а не «как повезёт»" },
    { n: "05", t: "Как ставить задачи AI и получать качественный результат — пошаговый подход" },
    { n: "06", t: "Как доводить проекты до уровня который не стыдно показать" },
  ];

  return (
    <section id="program" className="bg-white border-t border-foreground/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <SectionLabel num="05" text="Два вебинара" />
        <div className="mt-12 grid items-stretch gap-12 sm:mt-14 md:grid-cols-2 md:gap-10">
          <ProgramCard
            badge={nailsBadge}
            badgeAlt="Pixel-art маникюр — превосходство"
            num="01"
            title="Базовый минимум"
            date="5 июня · 18:00 · 1,5 часа + Q&A · €50"
            intro="Как перестать объяснять AI одно и то же по кругу, платить подрядчикам за мелкие задачи, которые теперь закроешь сама, и нервничать из-за дел которые копятся неделями"
            items={w1}
            bonus="Skills, MCP, Cursor, Claude Code, Obsidian"
            bonusIcon="🛠️"
            badgeClass="badge-nails"
            bonusLabel="Инструменты"
          />
          <ProgramCard
            badge={crownBadge}
            badgeAlt="Pixel-art победительница в короне"
            num="02"
            title="Роскошный максимум"
            date="6 июня · 18:00 · 1,5 часа + Q&A · €50"
            intro="Как нетехническому специалисту вайбкодить работающие проекты, которые не выглядят собранными «на коленке» и потенциально можно масштабировать"
            items={w2}
            bonus="список 100 идей что можно создать с Claude Code"
            badgeClass="badge-crown"
          />
        </div>

        <Pricing />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <div id="pricing">
      <div className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-3">
        <div className="bg-cream relative flex flex-col items-center rounded-3xl p-6 text-center ring-1 ring-foreground/10 sm:p-8">
          <div className="font-mono text-[11px] uppercase tracking-widest text-foreground/55">
            Вебинар 1
          </div>
          <div className="mt-3 font-serif text-5xl leading-none sm:text-6xl">€50</div>
          <div className="mt-3 text-base text-foreground/80">«Базовый минимум»</div>
          <div className="mt-1 font-mono text-[11px] text-foreground/55">5 июня</div>
        </div>
        <div className="bg-gradient-brand relative flex flex-col items-center rounded-3xl p-6 text-center text-white ring-1 ring-foreground/10 sm:p-8">
          <span className="bg-foreground text-cream absolute -top-3 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
            Самый частый выбор
          </span>
          <div className="font-mono text-[11px] uppercase tracking-widest text-white/80">
            Оба вебинара
          </div>
          <div className="mt-3 font-serif text-5xl leading-none sm:text-6xl">€90</div>
          <div className="mt-3 text-base text-white/90">5 и 6 июня</div>
          <div className="mt-1 font-mono text-[11px] text-white/70">самый частый выбор</div>
        </div>
        <div className="bg-cream relative flex flex-col items-center rounded-3xl p-6 text-center ring-1 ring-foreground/10 sm:p-8">
          <div className="font-mono text-[11px] uppercase tracking-widest text-foreground/55">
            Вебинар 2
          </div>
          <div className="mt-3 font-serif text-5xl leading-none sm:text-6xl">€50</div>
          <div className="mt-3 text-base text-foreground/80">«Роскошный максимум»</div>
          <div className="mt-1 font-mono text-[11px] text-foreground/55">6 июня</div>
        </div>
      </div>
      <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-widest text-foreground/55">
        Записи доступны в течение 1 месяца после вебинара
      </p>
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_oklch(0.66_0.25_350_/_55%)] transition hover:-translate-y-0.5"
        >
          Записаться →
        </button>
      </div>
    </div>
  );
}

function Author() {
  const tags = [
    "ICF Level 2 коуч",
    "ACP-ITF фасилитатор",
    "10+ лет в образовании",
    "Claude Code",
    "Cursor",
    "Obsidian",
    "n8n",
    "Antigravity",
    "Codex",
  ];
  return (
    <section id="author" className="bg-cream border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <SectionLabel num="07" text="Автор" />

        {/* Quote first */}
        <blockquote className="border-magenta bg-pink-soft mt-8 rounded-r-2xl border-l-4 p-6 font-serif text-lg italic leading-snug sm:text-xl">
          «У тех кто осваивает ИИ без технического опыта, но с продуктовой, проджектовой
          или другой отраслевой экспертизой — большое преимущество перед технарями.
          И это преимущество имеет смысл наконец-то использовать.»
        </blockquote>

        {/* Card */}
        <div className="bg-cream mt-8 rounded-3xl p-5 ring-1 ring-foreground/10 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-8 sm:items-start">
            <div className="relative mx-auto sm:mx-0">
              <div className="bg-gradient-brand absolute -inset-2 -z-10 rounded-full opacity-50 blur-xl" />
              <img
                src={authorKsenia}
                alt="Ксения Ткачёва"
                className="ring-cream h-32 w-32 rounded-full object-cover shadow-xl ring-4 sm:h-36 sm:w-36"
              />
            </div>
            <div>
              <h3 className="font-serif text-3xl leading-tight sm:text-4xl">Ксения Ткачёва</h3>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-foreground/15 bg-background px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
                Сертифицированный коуч и фасилитатор с 10+ годами опыта в образовании
                взрослых. Делала образовательные и исследовательские проекты для{" "}
                <span className="bg-sky-soft px-1">Google, Huawei, Yandex, Sber</span>.
                С ноября 2022 года активно исследую AI-инструменты, вайбкожу и делюсь
                результатами в канале{" "}
                <a
                  href="https://t.me/girlsvibecode"
                  target="_blank"
                  rel="noreferrer"
                  className="border-magenta border-b-2 font-medium hover:text-foreground"
                >
                  @girlsvibecode
                </a>
                .
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
                Провела три потока ИИ-Мастерской — программы на 5 недель где участницы
                с нуля собирают свои AI-проекты. Все три потока —{" "}
                <span className="bg-mint-soft px-1">sold out</span>. Эти вебинары —
                формат поменьше, в котором я даю самое важное из мастерской.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Review = {
  name: string;
  role: string;
  handle: string;
  url: string;
  photo: string;
  text: React.ReactNode;
  tint: string;
};

const REVIEWS: Review[] = [
  {
    name: "Диана",
    role: "предприниматель",
    handle: "@dimakhortova",
    url: "https://instagram.com/dimakhortova",
    photo: reviewDiana,
    tint: "bg-pink-soft",
    text: (
      <>
        Безумно рада что начала погружаться в мир ИИ именно с Ксенией — буквально за
        ручку, с поддержкой и заботой. Ни одно обучение не вызывало столько восторга
        и энтузиазма.
      </>
    ),
  },
  {
    name: "Наталья",
    role: "соучредитель школы музыки Марс",
    handle: "@nnatalyy",
    url: "https://t.me/nnatalyy",
    photo: reviewNatalya,
    tint: "bg-mint-soft",
    text: (
      <>
        ИИ-мастерская Ксении — лучший AI опыт который у меня случился. Абсолютно без
        давления, в классной компании, хорошем ритме.
      </>
    ),
  },
  {
    name: "Ольга",
    role: "Finance Manager",
    handle: "@olgiva2012",
    url: "https://instagram.com/olgiva2012",
    photo: reviewOlga,
    tint: "bg-sky-soft",
    text: (
      <>
        Стоимость сэкономленного времени на изучение материала значительно дороже
        стоимости работы с Ксенией. Это действительно сдвиг мышления.
      </>
    ),
  },
  {
    name: "Надежда",
    role: "Social Media Strategist",
    handle: "@dyshez",
    url: "https://instagram.com/dyshez",
    photo: reviewNadezhda,
    tint: "bg-gold-soft",
    text: (
      <>
        У меня максимально нетехничная голова. Но с Ксенией я поняла как делать проекты
        вдолгую и как организовать контекст. База на которой можно выстроить всё что
        хочешь.
      </>
    ),
  },
  {
    name: "Женя",
    role: "Product & Marketing Lead",
    handle: "@tariquinn",
    url: "https://instagram.com/tariquinn",
    photo: reviewZhenya,
    tint: "bg-coral-soft",
    text: (
      <>
        Ксения дала базу, с которой за несколько часов в неделю ты можешь догнать и перегнать всех
        от кого как ты думала отстала на месяцы.
      </>
    ),
  },
];

function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="bg-background flex h-full flex-col rounded-3xl p-6 ring-1 ring-foreground/10 sm:p-7">
      <div className="flex items-start gap-3">
        <img
          src={r.photo}
          alt={r.name}
          loading="lazy"
          className={`${r.tint} h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-background`}
        />
        <div className="flex-1">
          <div className="text-[15px] font-semibold leading-tight">
            {r.name}
            <span className="font-normal text-foreground/70">, {r.role}</span>
            {" "}
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[12px] font-normal hover:underline"
              style={{ color: "var(--magenta)" }}
            >
              {r.handle} ↗
            </a>
          </div>
        </div>
      </div>
      <p className="mt-5 text-[15px] leading-relaxed text-foreground/85">{r.text}</p>
    </div>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="bg-white border-t border-foreground/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <h2 className="text-gradient-brand font-serif text-4xl font-bold leading-tight sm:text-5xl">
          Отзывы участниц
        </h2>
        <div className="bg-gradient-brand mt-3 h-1 w-24 rounded-full" />

        <div className="mt-10">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4">
              {REVIEWS.map((r, i) => (
                <CarouselItem
                  key={i}
                  className="pl-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <ReviewCard r={r} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex items-center justify-end gap-2 sm:mt-0">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items: { q: string; a: ReactNode }[] = [
    {
      q: "Можно купить только один вебинар? Что выбрать первым?",
      a: "Да, можно. Если только начинаешь — берите «базовый минимум». Если уже что-то пробовала — «роскошный максимум». Если сомневаешься брать ли оба — второй потом можно докупить.",
    },
    {
      q: "Нужны ли технические знания для участия?",
      a: <>Специальных технических знаний или образования не требуется, но нужно базовое умение пользоваться нейросетями: уровень 1–2 AI Fluency <a href="https://t.me/girlsvibecode/128" target="_blank" rel="noreferrer" className="text-magenta underline hover:opacity-80" style={{ color: "var(--magenta)" }}>по моей шкале</a>.</>,
    },
    {
      q: "Что я получу сразу после оплаты?",
      a: "Ты получишь подтверждение участия, ссылку на эфир и бонус — список 100 идей что можно создать с Claude Code, Obsidian и Cursor.",
    },
    {
      q: "Что я получу в конце?",
      a: "Понимание как делать AI-проекты с нуля, дорожную карту и разбор типичных ошибок — чтобы после вебинара сделать свой проект самостоятельно.",
    },
    {
      q: "Можно ли купить запись после вебинара?",
      a: "Да, если вы купили один вебинар, а решение про второй приняли позже. Если вы не купили ни один вебинар — купить запись после будет нельзя.",
    },
  ];
  return (
    <section id="faq" className="border-t border-foreground/10">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8 sm:py-20">
        <SectionLabel num="09" text="FAQ" />
        <div className="mt-8 divide-y divide-foreground/15">
          {items.map((it) => (
            <details key={it.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg sm:text-xl">
                {it.q}
                <span className="font-mono text-foreground/50 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section id="guide" className="bg-dots border-t border-foreground/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-gradient-brand flex flex-col justify-between rounded-3xl p-6 text-white sm:p-8">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-white/80">
                <span>// 10</span>
                <span className="h-px w-10 bg-white/40" />
                <span>Финал</span>
              </div>
              <h3 className="mt-5 font-serif text-2xl leading-tight sm:text-4xl">
                Два вечера, после которых вы понимаете AI-разработку
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/85 sm:text-base">
                5 и 6 июня. Живые эфиры с Q&A. €50 за один вебинар,
                €90 за оба.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="#pricing"
                className="text-foreground inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 sm:px-7 sm:py-4"
              >
                Записаться на вебинары →
              </a>
            </div>
          </div>
          <div className="bg-cream flex flex-col justify-between rounded-3xl p-6 ring-1 ring-foreground/10 sm:p-8">
            <div>
              <span className="inline-flex rounded-full border border-foreground/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider">
                Free · PDF
              </span>
              <h3 className="mt-5 font-serif text-2xl leading-tight sm:text-4xl">
                Гайд: связка Obsidian + Claude Code + Cursor
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                Если ещё не готовы платить — заберите бесплатный PDF. Базовая
                настройка, которая экономит первые недели мучений.
              </p>
            </div>
            <form className="bg-cream mt-8 flex flex-col gap-2 rounded-3xl p-1.5 ring-1 ring-foreground/15 sm:flex-row sm:rounded-full">
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="flex-1 rounded-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-foreground/40"
              />
              <button
                type="submit"
                className="bg-gradient-brand rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Получить
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-foreground/10 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-foreground/70">
          <a
            href="https://t.me/girlsvibecode"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <Send size={16} />
            Telegram
          </a>
          <span className="hidden text-foreground/30 sm:inline">|</span>
          <a
            href="https://instagram.com/tkacheva_ksenya"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <Instagram size={16} />
            Instagram
          </a>
        </div>
        <div className="font-mono text-[11px] text-foreground/50">
          Made by Kseniya Tkacheva ·{" "}
          <a
            href="https://t.me/girlsvibecode"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground"
          >
            @girlsvibecode
          </a>{" "}
          · 2026
        </div>
        <div className="font-mono text-[11px] text-foreground/40">
          Ткачева Ксения Андреевна · ИНН: 710306307041
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Audience />
      <BeforeAfter />
      <Program />
      <Author />
      <Reviews />
      <FAQ />
      <Final />
      <Footer />
    </div>
  );
}
