import type { ReactNode } from "react";

export function SubpageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 bg-gradient-to-b from-[#f5f3ff] via-white to-[#faf8ff] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 line-grid [--grid-color:rgba(109,40,217,0.055)] [mask-image:linear-gradient(180deg,transparent_15%,#000_55%,transparent_100%)]"
      />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6d28d9] mb-4">
          {eyebrow}
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.04] text-[#392a46]">
          {title}{" "}
          {accent && (
            <span className="bg-gradient-to-r from-[#6d28d9] via-[#7f56d9] to-[#8300ff] bg-clip-text text-transparent">
              {accent}
            </span>
          )}
        </h1>
        <p className="text-base sm:text-lg text-[#475467] mt-5 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
