"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function LandingPreloader() {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Exact Sequential Pulse stagger on active "b" tiles (1, 3, 4)
      gsap.fromTo(
        ".sp-tile",
        { opacity: 0.25 },
        {
          opacity: 1,
          duration: 0.55,
          stagger: {
            each: 0.18,
            repeat: 1,
            yoyo: true,
          },
          ease: "power1.inOut",
        },
      );

      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.from(".sp-word", {
        yPercent: 100,
        opacity: 0,
        duration: 0.45,
        delay: 0.15,
        ease: "power3.out",
      }).to(overlayRef.current, {
        yPercent: -100,
        duration: 0.75,
        delay: 0.65,
        ease: "power4.inOut",
      });
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f5f3ff] text-[#0f0820] select-none pointer-events-none"
    >
      <div className="flex items-center gap-4">
        {/* Exact 4-block "b" mark from brello_loaders.html (Sequential Pulse) */}
        <div className="grid grid-cols-2 gap-1.5">
          <span className="sp-tile w-4 h-4 rounded-[4px] bg-[#6d28d9] opacity-25" />
          <span className="w-4 h-4 rounded-[4px] bg-[#e5e7eb]" />
          <span className="sp-tile w-4 h-4 rounded-[4px] bg-[#6d28d9] opacity-25" />
          <span className="sp-tile w-4 h-4 rounded-[4px] bg-[#6d28d9] opacity-25" />
        </div>
        <div className="overflow-hidden">
          <span className="sp-word block text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[#392a46]">
            brello
          </span>
        </div>
      </div>
      <div className="overflow-hidden mt-3">
        <span className="sp-word block text-[11px] uppercase tracking-[0.22em] text-[#6d28d9] font-semibold">
          HRMS · Attendance · Payroll
        </span>
      </div>
    </div>
  );
}
