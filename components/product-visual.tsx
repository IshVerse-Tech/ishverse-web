/**
 * Module: ProductVisual
 * Context: See docs/design/DESIGN-SYSTEM.md (Mobile navigation) — product showcase cards.
 * Decorative preview per product: real app screenshots cropped at the card
 * edge, or Rize's timetable grid. The card text carries the meaning.
 * Exports: ProductVisual
 */
import Image from "next/image";
import type { Product } from "@/lib/site";
import { RizeTimetableGrid } from "./rize/timetable-grid";

type Shot = { src: string; dark?: string };

const SHOTS: Record<Exclude<Product["id"], "rize">, [Shot, Shot]> = {
  gospel: [
    { src: "/gospel/home-light.png", dark: "/gospel/home-dark.png" },
    { src: "/gospel/bible.png" },
  ],
  bloom: [{ src: "/bloom/screens/journey.jpg" }, { src: "/bloom/screens/flow.jpg" }],
  workout: [{ src: "/workout/dashboard.png" }, { src: "/workout/run.png" }],
  nepho: [{ src: "/nepho/today.png" }, { src: "/nepho/insights.png" }],
};

function Screen({ src, className = "" }: { src: string; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      width={1206}
      height={2622}
      sizes="200px"
      className={`h-auto w-full rounded-[1.4rem] ${className}`}
    />
  );
}

function Phone({ shot, className }: { shot: Shot; className: string }) {
  return (
    <div
      className={`absolute w-[44%] max-w-[190px] rounded-[1.8rem] border border-divider bg-bg p-1.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transition-none ${className}`}
    >
      {shot.dark ? (
        <>
          <Screen src={shot.src} className="dark:hidden" />
          <Screen src={shot.dark} className="hidden dark:block" />
        </>
      ) : (
        <Screen src={shot.src} />
      )}
    </div>
  );
}

export function ProductVisual({ id }: { id: Product["id"] }) {
  if (id === "rize") {
    return (
      <div aria-hidden className="p-4 pt-0 sm:p-6 sm:pt-0 lg:p-8">
        <RizeTimetableGrid className="" />
      </div>
    );
  }
  const [front, back] = SHOTS[id];
  return (
    <div aria-hidden className="relative h-72 overflow-hidden sm:h-80">
      <Phone shot={back} className="top-12 left-[52%]" />
      <Phone shot={front} className="top-4 right-[50%]" />
    </div>
  );
}
