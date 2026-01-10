import { Reveal } from "./Reveal";
import mainPhoto from "../assets/main.jpg";
import { profile } from "../content/profile";

const isExternalLink = (href: string) => href.startsWith("http");

export function Hero() {
  const primaryCta = profile.hero.cta.primary;
  const secondaryCta = profile.hero.cta.secondary;

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute -bottom-40 right-10 h-[420px] w-[420px] rounded-full bg-blue-400/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-20 pb-14 md:pt-28 md:pb-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Reveal>
              <h1 className="text-5xl font-semibold leading-tight text-slate-100 md:text-7xl">
                <span className="block">{profile.hero.name}</span>
                <span className="mt-6 block text-xl font-medium uppercase tracking-[0.18em] text-blue-200/80 md:text-3xl">
                  {profile.hero.role}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-4 max-w-xl whitespace-pre-line text-base leading-relaxed text-slate-300 md:text-lg">
                {profile.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={primaryCta.href}
                  target={isExternalLink(primaryCta.href) ? "_blank" : undefined}
                  rel={isExternalLink(primaryCta.href) ? "noreferrer" : undefined}
                  className="inline-flex items-center justify-center rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-400 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.35),0_18px_55px_-18px_rgba(59,130,246,0.6)]"
                >
                  {primaryCta.label}
                </a>

                <a
                  href={secondaryCta.href}
                  target={isExternalLink(secondaryCta.href) ? "_blank" : undefined}
                  rel={isExternalLink(secondaryCta.href) ? "noreferrer" : undefined}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-white/10"
                >
                  {secondaryCta.label}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-2 text-xs text-slate-300">
                {profile.hero.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={mainPhoto}
                    alt={profile.hero.name}
                    className="h-[420px] w-full object-cover md:h-[520px]"
                  />
                </div>
              </div>

              <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[32px] bg-blue-500/10 blur-2xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
