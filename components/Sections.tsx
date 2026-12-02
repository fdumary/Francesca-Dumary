"use client";

import Image from "next/image";
import { useState } from "react";
import shark from "@/assets/francesca-shark.jpg";
import { education, experience, hackathons, resumeHref, site, toolbox } from "@/lib/data";
import { Magnetic } from "./fx";
import { Icon, Reveal, SectionHeading, SmoothLink } from "./ui";

/* ---------- Experience, education, hackathons ---------- */

export function Background() {
  return (
    <section id="experience" className="sheet grain isolate overflow-hidden bg-night pb-32 pt-24 text-white md:pb-40 md:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-[10%] top-[5%] size-[44rem] animate-drift-slow rounded-full bg-[radial-gradient(closest-side,rgba(18,87,230,0.5),transparent_70%)]" />
        <div className="absolute -right-[10%] bottom-[-25%] size-[40rem] animate-drift rounded-full bg-[radial-gradient(closest-side,rgba(255,194,51,0.16),transparent_70%)]" />
      </div>

      <div className="wrap">
        <SectionHeading dark kicker="Background" title="Where I've worked and studied." />

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h3 className="h-title text-2xl">Experience</h3>
            <ol className="mt-6 grid gap-4">
              {experience.map((job, i) => (
                <Reveal key={job.org} delay={i * 0.06}>
                  <li className="rounded-3xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="h-title text-2xl">
                        {job.role} <span className="font-medium text-azure">at {job.org}</span>
                      </h4>
                      <p className="flex items-center gap-2 text-mist">
                        {job.current ? <span className="size-2 rounded-full bg-marigold" aria-hidden="true" /> : null}
                        {job.when}
                      </p>
                    </div>
                    <p className="mt-1 text-mist">{job.place}</p>
                    <ul className="mt-4 grid gap-2 leading-relaxed text-white/85">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-marigold" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    {"caseStudy" in job && job.caseStudy ? (
                      <p className="mt-4">
                        <SmoothLink to={job.caseStudy} className="link-u text-azure hover:text-white">
                          See the Eli case study and its results
                        </SmoothLink>
                      </p>
                    ) : null}
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="grid content-start gap-12">
            <Reveal>
              <h3 className="h-title text-2xl">Education</h3>
              <ul className="mt-6 grid gap-5 border-l border-white/15 pl-6">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="text-lg font-semibold">{e.degree}</p>
                    <p className="text-mist">{e.school}</p>
                    <p className="text-sm text-mist/80">{e.when}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <h3 className="h-title text-2xl">Hackathons</h3>
              <div className="relative mt-6 overflow-hidden rounded-3xl border border-marigold/50 bg-marigold/[0.08] p-5">
                <div className="absolute -right-8 -top-10 size-40 rounded-full bg-marigold/25 blur-3xl" aria-hidden="true" />
                <div className="relative flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-marigold text-ink">
                    <Icon name="trophy" className="size-6" />
                  </span>
                  <div>
                    <p className="font-semibold text-marigold">First place, General Track</p>
                    <p className="text-lg font-semibold">EmpowHer Hackathon 2025</p>
                  </div>
                </div>
              </div>
              <ul className="mt-4 grid gap-3 border-l border-white/15 pl-6">
                {hackathons.map((h) => (
                  <li key={h.event}>
                    <p className="font-semibold">{h.event}</p>
                    <p className="text-sm text-mist">{h.result}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

export function About() {
  return (
    <section id="about" className="sheet dot-paper bg-paper pb-32 pt-24 md:pb-40 md:pt-32">
      <div className="wrap grid gap-x-14 gap-y-10 lg:grid-cols-[0.72fr_1.28fr]">
        <Reveal>
          <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-night shadow-[0_40px_80px_-40px_rgba(10,18,48,0.6)] lg:sticky lg:top-28">
            <Image
              src={shark}
              alt="Francesca smiling and holding a large plush shark"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 420px, 92vw"
              className="object-cover object-[45%_20%]"
            />
          </figure>
        </Reveal>

        <div>
          <SectionHeading kicker="About me" title="I love building products people enjoy using." />
          <Reveal className="mt-8 grid max-w-2xl gap-4 text-lg leading-relaxed text-ink/85 md:text-xl">
            <p>
              I mostly work in TypeScript and React, and I&apos;m just as at home in Python, whether that
              means building out a backend, hooking up APIs or digging into data. I also come from a
              design background, so I&apos;m good at taking a rough idea and shaping it into something
              clean and easy to use.
            </p>
            <p>
              Hackathons are what got me into programming in the first place, and I still love the
              thrill of building something real on a tight clock. On campus I&apos;m the Administrative
              Officer for FAU&apos;s chapter of Women in Engineering and Computer Science (WIECS).
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <h3 className="h-title text-2xl text-ink">Toolbox</h3>
            <dl className="mt-5 grid gap-4 border-t border-ink/10 pt-5">
              {toolbox.map((row) => (
                <div key={row.group} className="grid gap-2 sm:grid-cols-[9rem_1fr]">
                  <dt className="pt-1 text-slate">{row.group}</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {row.items.map((t) => (
                      <span key={t} className="rounded-full border border-ink/10 bg-white px-3 py-1 text-[0.95rem] font-medium text-ink">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

export function Contact() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2600);
  }

  return (
    <section id="contact" className="sheet grain isolate overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-[-35%] size-[70rem] -translate-x-1/2 animate-drift-slow rounded-full bg-[radial-gradient(closest-side,rgba(18,87,230,0.9),transparent_70%)]" />
        <div className="absolute bottom-[-45%] right-[-5%] size-[40rem] animate-drift rounded-full bg-[radial-gradient(closest-side,rgba(255,194,51,0.22),transparent_70%)]" />
      </div>

      <div className="wrap pb-20 pt-28 text-center md:pb-24 md:pt-40">
        <Reveal>
          <p className="mx-auto inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] py-2 pl-3.5 pr-5 text-[0.95rem] font-medium backdrop-blur">
            <span className="relative grid size-2.5 place-items-center" aria-hidden="true">
              <span className="absolute size-2.5 animate-pulse-ring rounded-full bg-marigold" />
              <span className="size-2.5 rounded-full bg-marigold" />
            </span>
            Open to frontend and full-stack roles
          </p>
          <h2 className="h-display mx-auto mt-8 max-w-4xl text-[clamp(2.6rem,7vw,6rem)]">
            Have a role in mind? Let&apos;s talk.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mist md:text-xl">
            I&apos;m looking for a team where I can take features from the first sketch all the way
            to deployment. I&apos;m based in {site.location}, and email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <a
            href={`mailto:${site.email}`}
            className="h-display inline-block break-all text-[clamp(1.5rem,4.6vw,3.5rem)] text-marigold underline decoration-marigold/30 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-marigold"
          >
            {site.email}
          </a>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Magnetic>
              <button type="button" onClick={copy} className="btn btn-gold">
                <Icon name={state === "copied" ? "check" : "copy"} />
                <span aria-live="polite">
                  {state === "copied" ? "Email copied" : state === "failed" ? "Copy failed, select it above" : "Copy email"}
                </span>
              </button>
            </Magnetic>
            {resumeHref ? (
              <a href={resumeHref} download className="btn btn-ghost">
                <Icon name="doc" />
                Download résumé
              </a>
            ) : null}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              LinkedIn
              <Icon name="out" className="size-4" />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              GitHub
              <Icon name="out" className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>

      <p
        aria-hidden="true"
        className="h-display pointer-events-none select-none whitespace-nowrap bg-gradient-to-b from-white/25 to-white/0 bg-clip-text pb-2 text-center text-[13.2vw] leading-[0.82] text-transparent"
      >
        Francesca Dumary
      </p>

      <footer className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7 text-[0.95rem] text-mist">
          <p>© 2026 Francesca Dumary</p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
          <SmoothLink to="top" className="link-u hover:text-white">
            Back to top
          </SmoothLink>
        </div>
      </footer>
    </section>
  );
}
