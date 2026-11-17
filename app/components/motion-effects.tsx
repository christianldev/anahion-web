"use client";

import { useEffect, useState } from "react";

export function MotionEffects() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(height > 0 ? top / height : 0);
        setShowTop(top > 700);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); cancelAnimationFrame(frame); };
  }, []);

  return <><div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[#785743]" style={{ transform: `scaleX(${progress})` }} />{showTop && <button type="button" aria-label="Volver arriba" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full bg-black text-lg text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#785743]">↑</button>}</>;
}
