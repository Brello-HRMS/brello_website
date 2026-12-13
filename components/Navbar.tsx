"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getLoginUrl, getRegisterUrl } from "@/lib/urls";

const NAV_LINKS = [
  { label: "Modules", href: "/#modules" },
  { label: "Lifecycle", href: "/#lifecycle" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Pricing", href: "/pricing" },
  { label: "Playground", href: "/playground" },
];

export function BrelloLogoMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="grid grid-cols-2 gap-0.5 p-1 rounded-md">
        <span className="w-2 h-2 rounded-[2px] bg-[#6d28d9]" />
        <span
          className={`w-2 h-2 rounded-[2px] ${
            inverted ? "bg-white/20" : "bg-[#e5e7eb]"
          }`}
        />
        <span className="w-2 h-2 rounded-[2px] bg-[#6d28d9]" />
        <span className="w-2 h-2 rounded-[2px] bg-[#6d28d9]" />
      </span>
      <span
        className={`font-bold text-base tracking-[-0.03em] transition-colors ${
          inverted ? "text-white" : "text-[#141414]"
        }`}
      >
        Brello
      </span>
    </span>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const overDarkHero = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        !scrolled
          ? "bg-transparent"
          : "bg-white/90 backdrop-blur-xl border-b border-black/[0.06]"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="shrink-0">
            <BrelloLogoMark inverted={overDarkHero} />
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs uppercase tracking-[0.08em] font-medium transition-colors ${
                  overDarkHero
                    ? "text-white/75 hover:text-white"
                    : pathname === link.href
                      ? "text-[#6d28d9]"
                      : "text-[#475467] hover:text-[#141414]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={getLoginUrl()}
              className={`text-xs uppercase tracking-[0.08em] font-semibold transition-colors ${
                overDarkHero
                  ? "text-white/80 hover:text-white"
                  : "text-[#344054] hover:text-[#141414]"
              }`}
            >
              Sign in
            </a>
            <a
              href={getRegisterUrl(1)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.06em] font-semibold rounded-full transition-colors ${
                overDarkHero
                  ? "bg-white text-[#1a0d2e] hover:bg-[#ede9f8]"
                  : "bg-[#6d28d9] text-white hover:bg-[#5b21b6]"
              }`}
            >
              Start Trial
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={`lg:hidden p-2 ${overDarkHero ? "text-white" : "text-[#141414]"}`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-white rounded-2xl p-4 mb-3 shadow-xl border border-black/[0.06] space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-medium text-[#141414]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2 border-t border-black/[0.06]">
              <a
                href={getLoginUrl()}
                className="w-full text-center py-2 text-sm font-medium text-[#344054]"
              >
                Sign in
              </a>
              <a
                href={getRegisterUrl(1)}
                className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#6d28d9] rounded-full"
              >
                Start Free Trial
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
