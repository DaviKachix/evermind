"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/5" aria-hidden="true"><span className="block h-full origin-left bg-sky transition-transform duration-150" style={{ transform: `scaleX(${progress})` }}/></div>;
}
