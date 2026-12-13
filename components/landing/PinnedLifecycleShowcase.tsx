"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: "01",
    badge: "Organization & RBAC",
    title: "Structure your org before anything runs",
    desc: "Configure departments, designations, custom roles, and module permissions. Dependent modules stay safely locked until prerequisites are in place.",
    bullets: [
      "Multi-organization & reporting hierarchy",
      "Granular role-based access control (OWNER, HR, Employee)",
      "Setup guardrail locks for Leave & Payroll",
    ],
  },
  {
    step: "02",
    badge: "Offers & OTP Onboarding",
    title: "Offer portal to passwordless sign-in",
    desc: "Issue branded offer letters, let candidates accept or request changes on the public Offer Portal, and onboard hires with 6-digit email OTP authentication.",
    bullets: [
      "Lifecycle states: CREATED → INVITED → ACTIVE",
      "Zero employee passwords — email OTP + HttpOnly sessions",
      "Self-service profile, documents, PAN/UAN/Aadhaar & bank info",
    ],
  },
  {
    step: "03",
    badge: "Attendance, Leave & Timesheets",
    title: "Daily operations without spreadsheet chasing",
    desc: "Employees clock in within office geo-fences, submit late reasons, request leave against real-time balances, and log project timesheets for manager approval.",
    bullets: [
      "Shift rules, geo-fencing & manual daily attendance overrides",
      "Configurable leave policies & multi-calendar holidays",
      "Expense reimbursements with receipt uploads & approval trails",
    ],
  },
  {
    step: "04",
    badge: "Payroll Runs & GST Billing",
    title: "Prepare, lock & disburse monthly payroll",
    desc: "Run monthly payroll with PF, ESI, Professional Tax, and TDS calculations, generate PDF payslips, export to ExcelJS, and manage Razorpay GST invoices.",
    bullets: [
      "Run workflow: DRAFT → PREPARED → PROCESSED → LOCKED → DISBURSED",
      "Instant employee payslip PDFs & ExcelJS exports",
      "Razorpay subscription billing with 18% GST invoices",
    ],
  },
];

export function PinnedLifecycleShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            STAGES.length - 1,
            Math.floor(self.progress * STAGES.length),
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stage = STAGES[activeIndex];

  return (
    <section
      id="lifecycle"
      ref={sectionRef}
      aria-labelledby="lifecycle-title"
      className="relative z-10 h-[230vh] bg-white"
    >
      <div className="sticky top-0 h-svh flex items-center">
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Sticky Header + Step Selector */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d28d9]">
              Four Stages. One Continuous System.
            </p>
            <h2
              id="lifecycle-title"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-[#141414] mt-3 leading-[1.04]"
            >
              From setup to monthly payslip.
            </h2>

            <div className="mt-8 space-y-2">
              {STAGES.map((s, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`w-full text-left flex items-center justify-between py-3 px-4 rounded-xl transition-all ${
                      isActive
                        ? "bg-[#f5f3ff] text-[#141414]"
                        : "text-[#475467] hover:text-[#141414]"
                    }`}
                  >
                    <span className="text-sm font-semibold">
                      <span className="text-[#6d28d9] mr-3 tabular-nums">{s.step}</span>
                      {s.badge}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                        isActive ? "bg-[#6d28d9] opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Active Stage Surface */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[2rem] bg-[#1a0d2e] text-white p-8 sm:p-12 overflow-hidden shadow-[0_32px_80px_-20px_rgba(26,13,46,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-4 right-6 text-[8rem] sm:text-[10rem] font-bold leading-none tracking-[-0.05em] text-white/[0.06]"
              >
                {stage.step}
              </span>

              <span className="relative text-xs font-bold uppercase tracking-[0.14em] text-[#c4b5fd]">
                {stage.step} · {stage.badge}
              </span>
              <h3 className="relative text-2xl sm:text-4xl font-bold tracking-[-0.03em] mt-3 leading-[1.08]">
                {stage.title}
              </h3>
              <p className="relative text-sm sm:text-base text-white/75 mt-4 leading-relaxed max-w-xl">
                {stage.desc}
              </p>

              <ul className="relative mt-8 pt-6 border-t border-white/10 space-y-3">
                {stage.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#c4b5fd]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 flex gap-2">
                {STAGES.map((s, idx) => (
                  <div
                    key={s.step}
                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                      idx <= activeIndex ? "bg-[#a78bfa]" : "bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
