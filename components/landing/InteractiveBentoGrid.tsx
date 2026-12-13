"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SAFEGUARDS = [
  {
    index: "01",
    tag: "Passwordless Auth",
    title: "100% Email OTP sign-in & registration",
    body: "Organization registration and daily employee login use time-bound 6-digit email OTPs with HttpOnly refresh cookies — eliminating password leaks and reset tickets.",
    meta: "10-min OTP expiry · Rate-limited · Zero stored employee passwords",
  },
  {
    index: "02",
    tag: "Setup Guardrails",
    title: "Interdependent modules unlock in order",
    body: "Payroll, Leave Requests, and Attendance Logs remain locked until prerequisite org setup (departments, shifts, leave types, statutory rules) is completed by the owner.",
    meta: "Prevents misconfigured leave balances or payroll runs",
  },
  {
    index: "03",
    tag: "Razorpay + GST Billing",
    title: "Automated invoicing per active employee",
    body: "Every organization starts with a 30-day free trial. Invoices snapshot active headcount, apply 18% GST with your GSTIN profile, and support Razorpay payment links and PDFs.",
    meta: "30-day free trial · 18% GST · Instant PDF receipts",
  },
  {
    index: "04",
    tag: "Statutory & Exports",
    title: "PF, ESI, PT & TDS built into payroll runs",
    body: "Configure salary components and statutory settings once. Run monthly payroll across DRAFT → PREPARED → PROCESSED → LOCKED → DISBURSED with PDF payslips and ExcelJS exports.",
    meta: "EPF · ESIC · Professional Tax · TDS · ExcelJS",
  },
];

export function InteractiveBentoGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".arch-item").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative z-20 -mt-8 rounded-t-[2rem] bg-[#140a24] text-white py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 line-grid [--grid-color:rgba(255,255,255,0.04)] [--grid-size:7rem]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c4b5fd]">
              Architecture &amp; Safeguards
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.02] mt-3">
              Zero passwords. Zero incomplete payroll runs.
            </h2>
            <p className="text-sm sm:text-base text-white/65 mt-5 leading-relaxed max-w-md">
              Every guardrail in Brello is enforced across both API and UI so HR teams never hit broken states mid-month.
            </p>
          </div>

          {/* Open, Borderless Editorial List */}
          <div className="lg:col-span-7 divide-y divide-white/10">
            {SAFEGUARDS.map((item) => (
              <div key={item.index} className="arch-item py-8 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#a78bfa] mb-3">
                  <span>{item.index}</span>
                  <span className="text-white/25">/</span>
                  <span>{item.tag}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
                  {item.body}
                </p>
                <p className="text-xs font-medium text-[#c4b5fd]/85 mt-4 tracking-wide">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
