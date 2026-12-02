import { PointerGlow } from "@/components/fx";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { About, Background, Contact } from "@/components/Sections";
import { CommandPalette } from "@/components/Smart";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-marigold focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to my work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Background />
        <About />
        <Contact />
      </main>
      <PointerGlow />
      <CommandPalette />
    </>
  );
}
