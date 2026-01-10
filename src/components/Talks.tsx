import { Reveal } from "./Reveal";

import talkVideo from "../assets/talk.mov";
import talk1 from "../assets/talk-1.jpg";
import talk2 from "../assets/talk-2.jpg";
import { useState } from "react";
import { Lightbox } from "./Lightbox";

export function Talks() {
  const [openImage, setOpenImage] = useState<null | { src: string; title: string }>(null);
  const [openVideo, setOpenVideo] = useState(false);

  const handleOpenImage = (src: string, title: string) => {
    setOpenVideo(false);
    setOpenImage({ src, title });
  };

  const handleOpenVideo = () => {
    setOpenImage(null);
    setOpenVideo(true);
  };

  const handleClose = () => {
    setOpenImage(null);
    setOpenVideo(false);
  };

  return (
    <section id="talks" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
         <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative">
            <Reveal>
              <h2 className="text-3xl font-semibold text-slate-100">
                Публичные выступления
              </h2>
              <p className="mt-3 max-w-2xl text-slate-400">
                Выступления и демо продукта на мероприятиях в рамках работы в Presentsimple.ai.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch">
              <div className="lg:col-span-2">
                <Reveal>
                  <button
                    type="button"
                    onClick={handleOpenVideo}
                    aria-label="Play talk video"
                    className="group w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.04)]"
                  >
                    <div className="relative h-[520px] w-full">
                      <video
                        src={talkVideo}
                        playsInline
                        preload="metadata"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        style={{ objectPosition: "50% 70%" }}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-slate-950/20 transition group-hover:bg-slate-950/30"
                      />
                      <span className="relative z-10 flex h-full w-full items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-lg transition group-hover:scale-105">
                          <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            className="ml-1 h-7 w-7 fill-current"
                          >
                            <path d="M8 5.5v13l10-6.5-10-6.5z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </button>
                </Reveal>
              </div>

              <div className="lg:col-span-1">
                <div className="grid gap-6">
                  <Reveal delay={0.08}>
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenImage(
                          talk1,
                          "Демонстрация продукта Presentsimple.ai перед делегацией из Казахстана"
                        )
                      }
                      className="group w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.22),0_18px_50px_-22px_rgba(59,130,246,0.55)]"
                    >
                      <div className="relative h-[248px] w-full">
                        <img
                          src={talk1}
                          alt="Выступление 1"
                          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          style={{ objectPosition: "50% 40%" }}
                        />
                      </div>
                    </button>
                  </Reveal>

                  <Reveal delay={0.16}>
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenImage(
                          talk2,
                          "Демонстрация продукта Presentsimple.ai перед делегацией из Казахстана"
                        )
                      }
                      className="group w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.22),0_18px_50px_-22px_rgba(59,130,246,0.55)]"
                    >
                      <div className="relative h-[248px] w-full">
                        <img
                          src={talk2}
                          alt="Выступление 2"
                          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          style={{ objectPosition: "50% 30%" }}
                        />
                      </div>
                    </button>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Lightbox open={openVideo || !!openImage} onClose={handleClose} title={openImage?.title}>
          {openVideo ? (
            <video
              src={talkVideo}
              controls
              playsInline
              autoPlay
              className="max-h-[80vh] w-full object-contain rounded-2xl bg-black"
            />
          ) : openImage ? (
            <img
              src={openImage.src}
              alt={openImage.title}
              className="max-h-[80vh] w-full object-contain rounded-2xl bg-black"
            />
          ) : null}
        </Lightbox>
      </div>
    </section>
  );
}
