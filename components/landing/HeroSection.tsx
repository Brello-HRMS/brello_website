"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getRegisterUrl } from "@/lib/urls";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        delay: 0.85,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
      });

      gsap.from(".hero-fade", {
        y: 20,
        opacity: 0,
        duration: 0.85,
        delay: 1.05,
        stagger: 0.08,
        ease: "power3.out",
      });

      if (titleRef.current) {
        gsap.to(titleRef.current, {
          y: -60,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (orbRef.current) {
        gsap.to(orbRef.current, {
          yPercent: 30,
          rotation: 24,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-between bg-gradient-to-b from-[#f5f3ff] via-white via-55% to-[#faf8ff] text-[#141414] pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden"
    >
      {/* Subtle Brello-tinted masked line-grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 line-grid [--grid-color:rgba(109,40,217,0.06)] [mask-image:linear-gradient(180deg,transparent_15%,#000_55%,transparent_100%)]"
      />

      {/* Kinetic geometric Brello mark in background */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5vw] top-[16vh] w-[46vw] max-w-[480px] aspect-square opacity-70 will-change-transform"
      >
        <div className="w-full h-full grid grid-cols-2 gap-5 rotate-12">
          <div className="rounded-[2.5rem] bg-[#ede9f8]/70 backdrop-blur-md" />
          <div className="rounded-[2.5rem] bg-[#6d28d9]/12 translate-y-8" />
          <div className="rounded-[2.5rem] bg-[#8300ff]/10 -translate-y-4" />
          <div className="rounded-[2.5rem] bg-[#392a46]/12 translate-y-4" />
        </div>
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-5 sm:px-8 my-auto">
        <p className="hero-fade text-xs uppercase tracking-[0.16em] font-semibold text-[#6d28d9] mb-6">
          Brello HRMS · Built for Indian Teams
        </p>

        <h1
          ref={titleRef}
          className="text-[clamp(2.8rem,7.5vw,6.6rem)] font-bold tracking-[-0.04em] leading-[0.96] text-[#392a46] max-w-5xl will-change-transform"
        >
          <span className="block overflow-hidden">
            <span className="hero-line block">HR, Attendance &amp;</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block bg-gradient-to-r from-[#6d28d9] via-[#7f56d9] to-[#8300ff] bg-clip-text text-transparent">
              Indian Payroll
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">That Scales With You.</span>
          </span>
        </h1>
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <p className="hero-fade text-sm sm:text-base text-[#475467] max-w-md leading-relaxed">
          Email OTP authentication, geo-fenced clock-ins, leave policies, offer portals, and PF/ESI/PT/TDS payroll runs — engineered in one unified system.
        </p>

        <div className="hero-fade flex flex-wrap items-center gap-3">
          <a
            href={getRegisterUrl(1)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#6d28d9] text-white hover:bg-[#5b21b6] text-xs uppercase tracking-[0.08em] font-semibold transition-colors shadow-[0_12px_32px_rgba(109,40,217,0.28)]"
          >
            Start 30-Day Trial
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            href="/playground"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/90 text-[#392a46] hover:bg-white shadow-[0_4px_16px_rgba(57,42,70,0.08)] text-xs uppercase tracking-[0.08em] font-semibold transition-colors"
          >
            Live Playground
          </Link>
          <Link
            href="#modules"
            className="hidden md:inline-flex items-center gap-1.5 ml-2 text-xs uppercase tracking-[0.1em] font-semibold text-[#475467] hover:text-[#392a46] transition-colors"
          >
            Scroll
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  );
}
