import Link from "next/link";
import { BrelloLogoMark } from "./Navbar";
import { getLoginUrl, getRegisterUrl } from "@/lib/urls";

const LINKS = {
  Platform: [
    { label: "Lifecycle", href: "/#lifecycle" },
    { label: "Modules", href: "/#modules" },
    { label: "Pricing", href: "/pricing" },
    { label: "Live Demo", href: "/playground" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
    { label: "How to Use", href: "/how-to-use" },
  ],
  Access: [
    { label: "Sign In (OTP)", href: getLoginUrl(), external: true },
    { label: "Start Free Trial", href: getRegisterUrl(1), external: true },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2">
            <div className="mb-4">
              <BrelloLogoMark inverted />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs mb-4">
              Unified HRMS, attendance, Indian statutory payroll, and billing — engineered for teams that want clarity over spreadsheets.
            </p>
            <a
              href="mailto:contact@brello.co.in"
              className="text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors"
            >
              contact@brello.co.in
            </a>
          </div>

          {Object.entries(LINKS).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Brello HRMS. Built in India.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-gray-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
