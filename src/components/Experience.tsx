import { useState } from "react";
import { Reveal } from "./Reveal";

type ResultItem = string | { text: string; href: string };

type ExperienceEntry = {
  company: string;
  badge: string;
  subtitle: string;
  clients?: string[];
  roleBullets: string[];
  resultsBullets: ResultItem[];
  stack: string[];
};

const EXPERIENCES: ExperienceEntry[] = [
  {
    company: "Presentsimple.ai",
    badge: "B2B / On-premise",
    subtitle:
      "AI-сервис для генерации презентаций (B2B и B2C). В B2B-модели продукт внедряется в контур клиента (on-premise) и используется командами от 10 до 150 человек.",
    clients: [
      "Северсталь",
      "Райффайзенбанк",
      "СберМаркетинг",
      "КРОК",
      "компании сегмента МСБ",
    ],
    roleBullets: [
      "управление проектами внедрения",
      "сбор требований и формирование ТЗ",
      "координация разработки",
      "взаимодействие с ИБ, юристами и закупками",
      "организация онбординга и обучения",
      "сопровождение после релиза",
    ],
    resultsBullets: [
      "успешные Enterprise-внедрения с продлениями",
      "апсейлы на 300–800 тыс. ₽ после основного внедрения",
      "15+ проектов “под ключ” для МСБ",
      {
        text: "участие в отраслевых мероприятиях и публичных презентациях продукта",
        href: "#talks",
      },
      "подготовка и подача заявки на резидентство Сколково",
    ],
    stack: [
      "Jira",
      "Docs",
      "Stakeholder management",
      "Onboarding",
      "On premise",
      "Demos",
    ],
  },
  {
    company: "ALT3 Capital (ex. Banana Crypto)",
    badge: "Subscription",
    subtitle:
      "Медиа- и продуктовая экосистема в сфере криптовалют. Подписочный продукт с аналитикой, обучающими материалами и онлайн-встречами.",
    roleBullets: [
      "запуск продукта с нуля совместно с фаундером",
      "формирование концепции и дорожной карты",
      "управление командой из 8 человек",
      "управление разработкой и релизами",
      "проектирование механик подписки и онбординга",
      "работа с ключевыми метриками продукта",
    ],
    resultsBullets: [
      "продукт доведён до стабильной подписочной модели",
      "200+ активных платящих пользователей",
      "снижение churn на ~15%",
      "рост вовлечённости пользователей на ~35%",
    ],
    stack: [
      "Notion",
      "Miro",
      "Product metrics",
      "Growth",
      "Telegram",
      "Community",
    ],
  },
];

const isLinkItem = (item: ResultItem): item is { text: string; href: string } =>
  typeof item === "object";

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = EXPERIENCES[activeIndex];

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <Reveal>
              <h2 className="text-3xl font-semibold text-slate-100">Опыт</h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                Ключевые проекты и результаты. От внедрений и подписки до метрик и
                роста.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                  {EXPERIENCES.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <Reveal key={item.company} delay={0.04 * index}>
                        <button
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          className={`group flex min-w-[220px] items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
                            isActive
                              ? "border-blue-500/40 bg-blue-500/10 text-slate-100 shadow-[0_0_0_1px_rgba(59,130,246,0.3)]"
                              : "border-white/10 bg-white/5 text-slate-300 hover:-translate-y-0.5 hover:border-blue-500/30"
                          }`}
                        >
                          <span className="flex-1">{item.company}</span>
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full transition ${
                              isActive ? "bg-blue-400" : "bg-white/30"
                            }`}
                          />
                        </button>
                      </Reveal>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-8">
                <Reveal>
                  <div className="rounded-3xl border border-white/10 bg-slate-950/40 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-semibold text-slate-100">
                        {active.company}
                      </h3>
                      <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-100">
                        {active.badge}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                      {active.subtitle}
                    </p>

                    {active.clients ? (
                      <div className="mt-6">
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                          Клиенты
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {active.clients.map((client) => (
                            <span
                              key={client}
                              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                            >
                              {client}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                          Моя роль
                        </div>
                        <ul className="mt-3 space-y-3 text-sm text-slate-300">
                          {active.roleBullets.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-2 w-2 shrink-0 rounded-[4px] bg-gradient-to-br from-blue-400 to-cyan-300" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                          Результаты
                        </div>
                        <ul className="mt-3 space-y-3 text-sm text-slate-300">
                          {active.resultsBullets.map((item) => (
                            <li
                              key={typeof item === "string" ? item : item.text}
                              className="flex w-full gap-3"
                            >
                              {isLinkItem(item) ? (
                                <a
                                  href={item.href}
                                  className="group flex w-full items-start gap-3 rounded-md border border-transparent -ml-2 pl-2 pr-1 transition hover:bg-white/5 hover:border hover:border-blue-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
                                >
                                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-400/90" />
                                  <span className="text-slate-200 transition group-hover:text-slate-100">
                                    {item.text}
                                  </span>
                                </a>
                              ) : (
                                <>
                                  <span className="mt-2 h-2 w-2 shrink-0 rounded-[4px] bg-gradient-to-br from-blue-400 to-cyan-300" />
                                  <span>{item}</span>
                                </>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                        Stack
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {active.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
