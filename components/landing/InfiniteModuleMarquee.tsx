"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLenisVelocity } from "@/components/SmoothScrollProvider";

const PRIMARY_ITEMS = [
  "EMPLOYEE DIRECTORY",
  "EMAIL OTP AUTH",
  "GEO-FENCED ATTENDANCE",
  "PAYROLL RUNS",
  "OFFER PORTAL",
  "LEAVE POLICIES",
];

const SECONDARY_ITEMS = [
  "PF · ESI · PT · TDS",
  "RAZORPAY 18% GST BILLING",
  "HR LETTERS & SIGNATURES",
  "PROJECT TIMESHEETS",
  "REIMBURSEMENTS",
  "ROLE-BASED ACCESS",
];

export function InfiniteModuleMarquee() {
  const containerRef = useRef<HTMLElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);
  const animTopRef = useRef<gsap.core.Tween | null>(null);
  const animBottomRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (topTrackRef.current) {
        animTopRef.current = gsap.to(topTrackRef.current, {
          xPercent: -50,
          duration: 28,
          ease: "none",
          repeat: -1,
        });
      }

      if (bottomTrackRef.current) {
        gsap.set(bottomTrackRef.current, { xPercent: -50 });
        animBottomRef.current = gsap.to(bottomTrackRef.current, {
          xPercent: 0,
          duration: 32,
          ease: "none",
          repeat: -1,
        });
      }
    }, containerRef);

    return () => {
      animTopRef.current = null;
      animBottomRef.current = null;
      ctx.revert();
    };
  }, []);

  useLenisVelocity((velocity) => {
    const boost = 1 + Math.min(Math.abs(velocity) * 0.12, 4);
    const skew = gsap.utils.clamp(-4, 4, velocity * 0.15);
    if (animTopRef.current) {
      gsap.to(animTopRef.current, { timeScale: boost, duration: 0.25, overwrite: true });
    }
    if (animBottomRef.current) {
      gsap.to(animBottomRef.current, { timeScale: boost, duration: 0.25, overwrite: true });
    }
    if (topTrackRef.current) {
      gsap.to(topTrackRef.current, { skewX: skew, duration: 0.25, overwrite: "auto" });
    }
    if (bottomTrackRef.current) {
      gsap.to(bottomTrackRef.current, { skewX: -skew, duration: 0.25, overwrite: "auto" });
    }
  });

  return (
    <section
      id="modules"
      ref={containerRef}
      className="relative z-10 -mt-8 rounded-t-[2rem] bg-white pt-16 pb-14 sm:pt-20 sm:pb-16 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d28d9]">
          More Than Attendance Tracking
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#141414] mt-2">
          Your Complete People Operations Stack.
        </h2>
      </div>

      <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] space-y-3">
        <div className="relative flex overflow-hidden">
          <div ref={topTrackRef} className="flex w-max items-center will-change-transform">
            {[...PRIMARY_ITEMS, ...PRIMARY_ITEMS].map((label, idx) => (
              <span
                key={`t1-${idx}`}
                className="inline-flex items-center text-2xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#141414] whitespace-nowrap"
              >
                <span className="px-5 sm:px-7">{label}</span>
                <span className="text-[#6d28d9] text-xl sm:text-3xl">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex overflow-hidden">
          <div ref={bottomTrackRef} className="flex w-max items-center will-change-transform">
            {[...SECONDARY_ITEMS, ...SECONDARY_ITEMS].map((label, idx) => (
              <span
                key={`t2-${idx}`}
                className="inline-flex items-center text-base sm:text-xl font-medium tracking-[0.06em] text-[#6d28d9]/85 whitespace-nowrap"
              >
                <span className="px-4 sm:px-6">{label}</span>
                <span className="text-[#d0c4f0]">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
