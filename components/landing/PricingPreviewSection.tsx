"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { usePlans } from "@/lib/plans";
import { getRegisterUrl } from "@/lib/urls";

export function PricingPreviewSection() {
  const { data: plans = [], isLoading } = usePlans();

  return (
    <section className="relative z-30 -mt-8 rounded-t-[2rem] bg-[#f9fafb] py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d28d9]">
            Simple Pricing
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#141414] mt-2">
            Start free for 30 days. Scale per active employee.
          </h2>
          <p className="text-sm sm:text-base text-[#475467] mt-3">
            Select a plan to jump straight into workspace setup — no credit card required.
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="h-80 rounded-3xl bg-white/80 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {plans.map((plan) => {
              const effectivePrice =
                plan.discount > 0
                  ? Math.round(plan.monthly * (1 - plan.discount / 100) * 100) / 100
                  : plan.monthly;

              return (
                <div
                  key={plan.name}
                  className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                    plan.highlight
                      ? "bg-gradient-to-br from-[#1a0d2e] to-[#392a46] text-white shadow-[0_24px_60px_-15px_rgba(26,13,46,0.28)]"
                      : "bg-white text-[#141414] shadow-[0_16px_50px_-15px_rgba(20,20,20,0.08)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold">{plan.name}</h3>
                      {plan.badge && (
                        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#6d28d9] text-white">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm mb-6 ${
                        plan.highlight ? "text-white/75" : "text-[#475467]"
                      }`}
                    >
                      {plan.desc}
                    </p>

                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl font-bold tabular-nums">
                        ₹{effectivePrice.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`text-xs ${
                          plan.highlight ? "text-white/70" : "text-[#475467]"
                        }`}
                      >
                        / active employee / month
                      </span>
                    </div>
                    <p
                      className={`text-xs mb-6 ${
                        plan.highlight ? "text-[#c4b5fd]" : "text-[#475467]"
                      }`}
                    >
                      Excl. 18% GST · 30-day free trial
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {plan.features.slice(0, 6).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              plan.highlight ? "text-[#c4b5fd]" : "text-[#6d28d9]"
                            }`}
                          />
                          <span className={plan.highlight ? "text-white/90" : "text-[#344054]"}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getRegisterUrl(plan.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full text-sm font-semibold transition-colors ${
                      plan.highlight
                        ? "bg-white text-[#1a0d2e] hover:bg-[#ede9f8]"
                        : "bg-[#6d28d9] text-white hover:bg-[#5b21b6]"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            href="/pricing"
            className="text-sm font-semibold text-[#6d28d9] hover:text-[#5b21b6] transition-colors"
          >
            Compare full plan details &amp; FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
