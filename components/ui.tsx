"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { SplitWords } from "./fx";

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.6, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to `value` once, when it first becomes visible. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}

/** In-page link that scrolls smoothly and leaves the address bar alone. */
export function SmoothLink({
  to,
  children,
  className,
  onNavigate,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  function go(e: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById(to);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    onNavigate?.();
  }
  return (
    <a href={`#${to}`} onClick={go} className={className}>
      {children}
    </a>
  );
}

/** Writes the pointer position into CSS variables for the `.spotlight` highlight. */
export function trackPointer(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function BrowserFrame({
  address,
  children,
  className = "",
}: {
  address: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/15 bg-[#0b0f24] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.06] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
          <i className="size-2.5 rounded-full bg-white/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-black/25 px-3 py-1 text-center text-xs text-white/60">
          {address}
        </span>
      </div>
      {children}
    </div>
  );
}

export function SectionHeading({
  kicker,
  title,
  intro,
  dark = false,
}: {
  kicker: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className={`mb-4 flex items-center gap-3 text-base font-medium ${dark ? "text-azure" : "text-cobalt"}`}>
        <span className={`h-px w-10 ${dark ? "bg-azure/60" : "bg-cobalt/50"}`} aria-hidden="true" />
        {kicker}
      </p>
      <h2 className={`h-display text-[clamp(2.4rem,5.4vw,4.5rem)] ${dark ? "text-white" : "text-ink"}`}>
        <SplitWords text={title} />
      </h2>
      {intro ? (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed md:text-xl ${dark ? "text-mist" : "text-slate"}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

const paths: Record<string, ReactNode> = {
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4" />
    </>
  ),
  cap: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11.2V16c1.5 1.5 3.4 2.2 5.5 2.2s4-.7 5.5-2.2v-4.8M21.5 9v5" />
    </>
  ),
  code: <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />,
  cursor: <path d="M5 3.5 19 11l-6.2 1.6L11 19 5 3.5Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2" />
      <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
    </>
  ),
  out: <path d="M8 16 16.5 7.5M9.5 7.5h7v7" />,
  menu: <path d="M4 7.5h16M4 12h16M4 16.5h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5Z" />
      <path d="M14 3.5v4h4M10 12h5M10 15.5h5" />
    </>
  ),
};

export function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
