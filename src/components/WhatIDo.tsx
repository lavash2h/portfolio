import { Reveal } from "./Reveal";
import { profile } from "../content/profile";

const isExternalLink = (href: string) => href.startsWith("http");

export function WhatIDo() {
  return (
    <section id="what-i-do" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
          <div className="pointer-events-none absolute -left-20 -top-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <Reveal>
              <h2 className="text-3xl font-semibold text-slate-100">
                {profile.whatIDo.title}
              </h2>
              <p className="mt-3 max-w-3xl whitespace-pre-line text-slate-400">
                {profile.whatIDo.intro}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {profile.whatIDo.cards.map((card, index) => (
                <Reveal key={card.title} delay={0.08 * index}>
                  <div className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.28),0_18px_50px_-24px_rgba(59,130,246,0.45)]">
                    <h3 className="text-xl font-semibold text-slate-100">
                      {card.title}
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                      {card.description}
                    </p>

                    <ul className="mt-4 space-y-3 text-sm text-slate-300">
                      {card.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-[4px] bg-gradient-to-br from-blue-400 to-cyan-300 transition duration-300 group-hover:scale-125" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {card.linkGroups ? (
                      <div className="mt-6 space-y-4">
                        {card.linkGroups.map((group) => (
                          <div key={group.title}>
                            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                              {group.title}
                            </div>
                            <div className="mt-3 grid gap-2">
                              {group.links.map((link) => (
                                <a
                                  key={link.label}
                                  href={link.href}
                                  target={isExternalLink(link.href) ? "_blank" : undefined}
                                  rel={isExternalLink(link.href) ? "noreferrer" : undefined}
                                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-white/10"
                                >
                                  {link.icon ? (
                                    <span className="text-blue-200">{link.icon}</span>
                                  ) : null}
                                  <span>{link.label}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}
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
