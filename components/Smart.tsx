"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { nav, projects, resumeHref, site } from "@/lib/data";
import { Icon } from "./ui";

/* Any component can open the palette by firing this event. */
const EVENT = "fd:open";

export function openPalette() {
  window.dispatchEvent(new Event(EVENT));
}

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function Overlay({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  // Close on Escape and keep the page behind from scrolling.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-night/70 p-4 pt-[12vh] backdrop-blur-md sm:p-8 sm:pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="w-full max-w-[38rem]"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------- Command palette ---------- */

type Command = {
  id: string;
  group: string;
  label: string;
  icon: string;
  href?: string;
  run?: () => void;
};

function Palette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState("");
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...nav.map((n) => ({
        id: `go-${n.id}`,
        group: "Go to",
        label: n.label,
        icon: "out",
        run: () => {
          onClose();
          scrollToId(n.id);
        },
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: `Copy email: ${site.email}`,
        icon: "copy",
        run: async () => {
          const ok = await copyText(site.email);
          setNote(ok ? "Email copied" : "Copy failed. The address is in the Contact section.");
        },
      },
      ...(resumeHref ? [{ id: "resume", group: "Links", label: "Open résumé (PDF)", icon: "doc", href: resumeHref }] : []),
      { id: "linkedin", group: "Links", label: "Open LinkedIn", icon: "out", href: site.linkedin },
      { id: "github", group: "Links", label: "Open GitHub", icon: "out", href: site.github },
      ...projects.map((p) => ({
        id: `demo-${p.slug}`,
        group: "Projects",
        label: `Open ${p.name.split(",")[0]} live demo`,
        icon: "out",
        href: p.demo,
      })),
    ],
    [onClose],
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q));
  }, [commands, query]);

  const current = Math.min(active, Math.max(shown.length - 1, 0));

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(shown.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + shown.length) % Math.max(shown.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      listRef.current?.querySelector<HTMLElement>(`[data-index="${current}"]`)?.click();
    }
  }

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${current}"]`)?.scrollIntoView({ block: "nearest" });
  }, [current]);

  let lastGroup = "";

  return (
    <Overlay label="Command palette" onClose={onClose}>
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-night-2/95 text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-5">
          <Icon name="search" className="size-5 text-mist" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setNote("");
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section, open a project, copy my email..."
            aria-label="Search commands"
            className="quiet-focus h-14 w-full bg-transparent text-lg placeholder:text-white/40"
          />
          <kbd className="rounded-md border border-white/15 px-2 py-1 text-xs text-mist">Esc</kbd>
        </div>
        <ul ref={listRef} className="max-h-[52vh] overflow-y-auto p-2" role="listbox" aria-label="Commands">
          {shown.length === 0 ? (
            <li className="px-4 py-8 text-center text-mist">Nothing matches that. Try &quot;work&quot; or &quot;email&quot;.</li>
          ) : null}
          {shown.map((c, i) => {
            const heading = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            const cls = `flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[1.05rem] transition-colors ${
              i === current ? "bg-white/12 text-white" : "text-white/80"
            }`;
            const inner = (
              <>
                <span className={`grid size-8 place-items-center rounded-lg ${i === current ? "bg-marigold text-ink" : "bg-white/10"}`}>
                  <Icon name={c.icon} className="size-4" />
                </span>
                <span className="min-w-0 flex-1 truncate">{c.label}</span>
              </>
            );
            return (
              <li key={c.id} role="option" aria-selected={i === current}>
                {heading ? <p className="px-4 pb-1 pt-3 text-sm text-mist">{heading}</p> : null}
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-index={i}
                    className={cls}
                    onMouseEnter={() => setActive(i)}
                    onClick={onClose}
                  >
                    {inner}
                  </a>
                ) : (
                  <button type="button" data-index={i} className={cls} onMouseEnter={() => setActive(i)} onClick={c.run}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <p className="flex min-h-11 items-center justify-between gap-4 border-t border-white/10 px-5 py-2.5 text-sm text-mist" aria-live="polite">
          <span>{note || "Arrow keys to move, Enter to choose"}</span>
          <span className="hidden sm:inline">Open any time with Ctrl K or ⌘ K</span>
        </p>
      </div>
    </Overlay>
  );
}

/* ---------- Host: listens for the open event and the keyboard shortcut ---------- */

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener(EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return <AnimatePresence>{open ? <Palette key="palette" onClose={close} /> : null}</AnimatePresence>;
}
