"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type KeyboardEvent } from "react";
import { eliCase, projects, type Project } from "@/lib/data";
import { Tilt } from "./fx";
import { BrowserFrame, Counter, Icon, Reveal, SectionHeading, trackPointer } from "./ui";

function Glow({ project }: { project: Project }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        className="absolute -right-24 -top-32 size-[34rem] rounded-full opacity-55 blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${project.tint}, transparent)` }}
      />
      <div
        className="absolute -bottom-40 -left-24 size-[30rem] rounded-full opacity-60 blur-3xl"
        style={{ background: `radial-gradient(closest-side, ${project.tint2}, transparent)` }}
      />
      <div className="spotlight absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}

/** Real screens from the live demo, one tab per screen. */
function Screens({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const id = useId();
  const shot = project.screens[index];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + project.screens.length) % project.screens.length;
    setIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="w-full">
      <BrowserFrame address={project.address}>
        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          className="relative aspect-[16/10] bg-[#0b0f24]"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={shot.label}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Image
                src={shot.image}
                alt={shot.alt}
                fill
                priority={priority && index === 0}
                placeholder="blur"
                sizes={sizes}
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </BrowserFrame>

      <div
        role="tablist"
        aria-label={`${project.name.split(",")[0]} screens`}
        onKeyDown={onKeyDown}
        className="mt-4 flex flex-wrap gap-2"
      >
        {project.screens.map((s, i) => (
          <button
            key={s.label}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${id}-panel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={`rounded-full border px-4 py-2 text-[0.95rem] font-medium transition-colors ${
              i === index
                ? "border-marigold bg-marigold text-ink"
                : "border-white/20 bg-white/[0.06] text-white/85 hover:bg-white/15"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-[2.75rem] text-[0.95rem] leading-snug text-mist">{shot.caption}</p>
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div>
      <p className="flex flex-wrap gap-3">
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-gold min-h-12 px-5 text-base">
          Open live demo
          <Icon name="out" className="size-4" />
        </a>
        <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-12 px-5 text-base">
          View code
          <Icon name="out" className="size-4" />
        </a>
      </p>
      {project.note ? <p className="mt-3 text-sm text-mist">{project.note}</p> : null}
    </div>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Built with">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-sm text-white/85">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Work() {
  const [eli, ...others] = projects;

  return (
    <section id="work" className="sheet dot-paper bg-paper pb-32 pt-24 md:pb-40 md:pt-32">
      <div className="wrap">
        <SectionHeading
          kicker="Selected work"
          title="Three things I've built."
          intro="Every screen below was captured from the live demo. Open any of them and try it yourself."
        />

        {/* Featured case study */}
        <Reveal className="mt-14">
          <article
            id="eli"
            onMouseMove={trackPointer}
            className="group relative isolate overflow-hidden rounded-[2rem] bg-night text-white shadow-[0_50px_100px_-40px_rgba(10,18,48,0.75)]"
          >
            <Glow project={eli} />
            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-14">
              <div className="flex flex-col gap-6">
                <p className="inline-flex w-max items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-sm font-medium">
                  <span className="size-2 rounded-full bg-marigold" aria-hidden="true" />
                  Case study
                </p>
                <div>
                  <h3 className="h-display text-4xl md:text-5xl">{eli.name}</h3>
                  <p className="mt-3 text-mist">{eliCase.role}</p>
                </div>
                <dl className="grid gap-5 border-t border-white/12 pt-6 text-[1.05rem] leading-relaxed">
                  <div>
                    <dt className="font-semibold text-azure">What it is</dt>
                    <dd className="mt-1 text-white/90">{eliCase.about}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-azure">What I built</dt>
                    <dd className="mt-1 text-white/90">{eliCase.built}</dd>
                  </div>
                </dl>
                <Tech items={eli.tech} />
                <Links project={eli} />
              </div>

              <div className="order-first self-start lg:sticky lg:top-28 lg:order-none">
                <Screens project={eli} sizes="(min-width: 1024px) 660px, 92vw" />
              </div>
            </div>

            <ul className="relative grid border-t border-white/12 sm:grid-cols-3" aria-label="Results from usability testing">
              {eliCase.results.map((r, i) => (
                <li
                  key={r.label}
                  className={`p-6 sm:p-8 lg:px-14 ${i > 0 ? "border-t border-white/12 sm:border-l sm:border-t-0" : ""}`}
                >
                  <span className="h-display block text-6xl text-marigold md:text-7xl">
                    <Counter value={r.value} suffix={r.suffix} />
                  </span>
                  <span className="mt-3 block max-w-xs leading-snug text-white/85">{r.label}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        {/* Two more builds */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {others.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <Tilt className="h-full" max={3}>
                <article
                  onMouseMove={trackPointer}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-night text-white shadow-[0_50px_100px_-40px_rgba(10,18,48,0.75)]"
                >
                  <Glow project={project} />
                  <div className="relative px-6 pt-6 sm:px-10 sm:pt-10">
                    <Screens project={project} sizes="(min-width: 1024px) 540px, 92vw" />
                  </div>
                  <div className="relative flex flex-1 flex-col gap-5 p-6 pt-4 sm:p-10 sm:pt-5">
                    <div>
                      <p className="text-azure">{project.kind}</p>
                      <h3 className="h-display mt-2 text-3xl md:text-4xl">{project.name}</h3>
                    </div>
                    <p className="text-[1.05rem] leading-relaxed text-white/85">{project.summary}</p>
                    <Tech items={project.tech} />
                    <div className="mt-auto pt-2">
                      <Links project={project} />
                    </div>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
