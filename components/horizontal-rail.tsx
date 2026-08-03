"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export function HorizontalRail({ children, label, dark = false }: { children: React.ReactNode; label: string; dark?: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => rail.current?.scrollBy({ left: direction * Math.min(window.innerWidth * .72, 760), behavior: "smooth" });
  return <div className="mt-10">
    <div className="mb-5 flex items-center justify-between">
      <p className={`text-xs font-bold uppercase tracking-[.18em] ${dark ? "text-white/40" : "text-slate-400"}`}>{label} · drag or use arrows</p>
      <div className="flex gap-2">
        <button onClick={() => move(-1)} aria-label={`Previous ${label}`} className={`grid size-10 place-items-center rounded-full border transition ${dark ? "border-white/15 text-white hover:border-sky hover:text-sky" : "border-slate-300 hover:border-cobalt hover:text-cobalt"}`}><ChevronLeft size={18}/></button>
        <button onClick={() => move(1)} aria-label={`Next ${label}`} className={`grid size-10 place-items-center rounded-full border transition ${dark ? "border-white/15 text-white hover:border-sky hover:text-sky" : "border-slate-300 hover:border-cobalt hover:text-cobalt"}`}><ChevronRight size={18}/></button>
      </div>
    </div>
    <div ref={rail} tabIndex={0} className="horizontal-track -mx-5 overflow-x-auto scroll-smooth px-5 pb-5 outline-none snap-x snap-mandatory sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">{children}</div>
  </div>;
}
