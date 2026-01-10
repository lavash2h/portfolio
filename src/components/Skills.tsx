import { Reveal } from "./Reveal";

const SKILL_GROUPS = [
  {
    title: "Project / Product",
    items: [
      "Управление командой",
      "Управление стейкхолдерами",
      "Agile, Scrum, Kanban",
      "CustDev",
      "Управление бэклогом",
      "Метрики продукта и внедрений",
    ],
  },
  {
    title: "Инструменты",
    items: [
      "Notion",
      "Jira", 
      "Miro",
      "Figma",
      "Postman, работа с API",
      "SQL",
      "amoCRM",
      "ChatGPT",
      "Perplexity",
      "Cursor",
      "Gemini"

    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <Reveal>
              <h2 className="text-3xl font-semibold text-slate-100">
                Навыки и инструменты
              </h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                PM-скиллы + инструменты, которые использую в работе ежедневно.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {SKILL_GROUPS.map((group, index) => (
                <Reveal key={group.title} delay={0.08 * index}>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
                    <h3 className="text-xl font-semibold text-slate-100">
                      {group.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-blue-500/10"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
