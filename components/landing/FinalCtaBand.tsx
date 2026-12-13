import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getRegisterUrl } from "@/lib/urls";

export function FinalCtaBand() {
  return (
    <section className="relative z-40 -mt-8 rounded-t-[2rem] bg-gradient-to-b from-[#140a24] via-[#2e1a4d] via-55% to-[#5b21b6] text-white py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 line-grid [mask-image:linear-gradient(90deg,transparent_25%,#000_100%)]"
      />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c4b5fd] mb-3">
          Get Started
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] mb-5">
          Set up your organization in Brello today.
        </h2>
        <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto mb-8">
          Verify your work email with OTP to start your 30-day free trial — no credit card required upfront.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={getRegisterUrl(1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#1a0d2e] hover:bg-[#ede9f8] text-xs uppercase tracking-[0.08em] font-semibold transition-colors"
          >
            Start 30-Day Free Trial
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-xs uppercase tracking-[0.08em] font-semibold transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
