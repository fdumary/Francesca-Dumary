"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
import { openPalette } from "./Smart";
import { Icon, SmoothLink } from "./ui";

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  // Highlight the link for whichever section sits in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of nav) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="h-[3px] origin-left bg-marigold"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <div className="wrap mt-3">
        <div className="relative flex items-center justify-between gap-3 rounded-full border border-white/12 bg-night/75 py-2 pl-2.5 pr-2 shadow-[0_14px_40px_-16px_rgba(0,6,30,0.8)] backdrop-blur-xl">
          <SmoothLink to="top" className="flex items-center gap-3 rounded-full pr-3 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-cobalt text-sm font-bold tracking-tight text-white">
              FD
            </span>
            <span className="hidden font-semibold [font-stretch:90%] sm:block">Francesca Dumary</span>
          </SmoothLink>

          <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <SmoothLink
                key={item.id}
                to={item.id}
                className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                  active === item.id ? "bg-white/12 text-white" : "text-mist hover:text-white"
                }`}
              >
                {item.label}
              </SmoothLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Search this site"
              className="hidden h-10 items-center gap-2 rounded-full border border-white/15 pl-3 pr-2 text-[0.9rem] text-mist transition-colors hover:border-white/35 hover:text-white sm:flex"
            >
              <Icon name="search" className="size-4" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs text-white/80">Ctrl K</kbd>
            </button>
            <SmoothLink
              to="contact"
              className="rounded-full bg-marigold px-5 py-2.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-[#ffd060]"
            >
              Hire me
            </SmoothLink>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-white/15 text-white md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>

          {open ? (
            <nav
              id="mobile-menu"
              aria-label="Sections"
              className="absolute inset-x-0 top-[calc(100%+0.5rem)] grid gap-1 rounded-3xl border border-white/12 bg-night/95 p-3 backdrop-blur-xl md:hidden"
            >
              {nav.map((item) => (
                <SmoothLink
                  key={item.id}
                  to={item.id}
                  onNavigate={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-lg font-medium text-white hover:bg-white/10"
                >
                  {item.label}
                </SmoothLink>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
