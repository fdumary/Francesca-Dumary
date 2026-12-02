"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent } from "react";
import portrait from "@/assets/francesca.jpg";
import { glance, resumeHref, site } from "@/lib/data";
import { DotField } from "./DotField";
import { Magnetic } from "./fx";
import { Icon, SmoothLink } from "./ui";

const headline = ["I design the product.", "Then I build it."];

export function Hero() {
  const reduce = useReducedMotion();

  // Pointer position, from -0.5 to 0.5, drives a gentle parallax on the portrait.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 16 });
  const sy = useSpring(py, { stiffness: 70, damping: 16 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [7, -7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-5, 5]);
  const nearX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const nearY = useTransform(sy, [-0.5, 0.5], [-16, 16]);
  const farX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const farY = useTransform(sy, [-0.5, 0.5], [9, -9]);

  function onMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.21, 0.6, 0.25, 1] as const },
        };

  return (
    <section
      id="top"
      onPointerMove={onMove}
      className="grain relative isolate overflow-hidden bg-night text-white"
    >
      {/* Atmosphere: drifting light, the dot field, then grain on top. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-[12%] top-[4%] size-[62vw] max-h-[900px] max-w-[900px] animate-drift rounded-full bg-[radial-gradient(closest-side,rgba(18,87,230,0.85),rgba(18,87,230,0)_72%)]" />
        <div className="absolute -left-[18%] -top-[22%] size-[58vw] max-h-[820px] max-w-[820px] animate-drift-slow rounded-full bg-[radial-gradient(closest-side,rgba(72,128,255,0.42),rgba(72,128,255,0)_70%)]" />
        <div className="absolute bottom-[-30%] left-[26%] size-[46vw] max-h-[640px] max-w-[640px] animate-drift rounded-full bg-[radial-gradient(closest-side,rgba(255,194,51,0.2),rgba(255,194,51,0)_70%)]" />
        <DotField className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-night" />
      </div>

      <div className="wrap grid items-center gap-x-10 gap-y-14 pb-14 pt-32 md:pt-40 lg:grid-cols-[1.22fr_0.78fr] lg:pb-16">
        <div>
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] py-2 pl-3.5 pr-5 text-[0.95rem] font-medium text-white backdrop-blur"
          >
            <span className="relative grid size-2.5 place-items-center" aria-hidden="true">
              <span className="absolute size-2.5 animate-pulse-ring rounded-full bg-marigold" />
              <span className="size-2.5 rounded-full bg-marigold" />
            </span>
            Open to frontend and full-stack roles
          </motion.p>

          <motion.p {...rise(0.08)} className="mt-8 text-xl text-mist md:text-2xl">
            Hi, I&apos;m <strong className="font-semibold text-white">Francesca Dumary</strong>.
          </motion.p>

          <h1 className="h-display mt-3 text-[clamp(2.75rem,5.3vw,4.9rem)]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em] lg:whitespace-nowrap">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.18 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...rise(0.5)} className="mt-7 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
            Frontend and full-stack developer in South Florida. I take features from the first Figma
            sketch to a deployed product, in TypeScript, React and Python.
          </motion.p>

          <motion.div {...rise(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <SmoothLink to="work" className="btn btn-gold">
                See my work
              </SmoothLink>
            </Magnetic>
            <Magnetic>
              {resumeHref ? (
                <a href={resumeHref} download className="btn btn-ghost">
                  <Icon name="doc" />
                  Download résumé
                </a>
              ) : (
                <SmoothLink to="contact" className="btn btn-ghost">
                  Get in touch
                </SmoothLink>
              )}
            </Magnetic>
          </motion.div>

          <motion.p {...rise(0.7)} className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-base text-mist">
            <a className="link-u hover:text-white" href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="link-u hover:text-white" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="link-u hover:text-white" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </motion.p>
        </div>

        {/* Portrait with floating cards */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[25rem] [perspective:1200px] lg:mr-4"
        >
          <motion.div style={{ rotateX, rotateY }} className="relative aspect-[4/5] [transform-style:preserve-3d]">
            <div className="absolute -inset-8 rounded-full bg-cobalt/55 blur-3xl" aria-hidden="true" />
            <motion.div
              style={{ x: farX, y: farY }}
              className="absolute -inset-4 rounded-b-[3.25rem] rounded-t-[999px] border border-dashed border-white/20"
              aria-hidden="true"
            />
            <div className="absolute inset-0 overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] border border-white/20 bg-cobalt-deep shadow-[0_50px_100px_-30px_rgba(0,10,60,0.9)]">
              <Image
                src={portrait}
                alt="Francesca Dumary, smiling, in glasses and a black blazer against a cobalt blue backdrop"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 400px, 80vw"
                className="object-cover object-[50%_18%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" />
            </div>

            <motion.div style={{ x: nearX, y: nearY }} className="absolute -left-2 -top-6 sm:-left-16 sm:top-[10%]">
              <div className="glass flex animate-bob items-center gap-3 rounded-2xl px-4 py-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white text-cobalt">
                  <Icon name="cursor" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-white/70">Designed in</span>
                  <span className="block text-base font-semibold">Figma</span>
                </span>
              </div>
            </motion.div>

            <motion.div style={{ x: nearX, y: nearY }} className="absolute -right-2 bottom-[17%] sm:-right-14 sm:bottom-[19%]">
              <div className="glass flex animate-bob items-center gap-3 rounded-2xl px-4 py-3 [animation-delay:-2s]">
                <span className="grid size-10 place-items-center rounded-xl bg-marigold text-ink">
                  <Icon name="code" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-white/70">Built in</span>
                  <span className="block text-base font-semibold">React + TypeScript</span>
                </span>
              </div>
            </motion.div>

            <motion.div style={{ x: farX, y: farY }} className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2">
              <div className="glass flex items-center gap-3 rounded-full py-2.5 pl-3 pr-5">
                <span className="grid size-8 place-items-center rounded-full bg-cobalt text-white">
                  <Icon name="cap" className="size-4" />
                </span>
                <span className="text-sm font-medium">M.S. Computer Science, FAU, May 2027</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* The four facts a recruiter looks for first */}
      <div className="wrap pb-24 lg:pb-28">
        <motion.dl
          {...rise(0.85)}
          className="grid gap-x-8 gap-y-6 border-t border-white/12 pt-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          {glance.map((g) => (
            <div key={g.label}>
              <dt className="text-[0.95rem] text-mist">{g.label}</dt>
              <dd className="mt-1 text-lg font-semibold leading-snug text-white">{g.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
