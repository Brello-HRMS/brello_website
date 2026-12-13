import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brello.co.in"),
  title: {
    default: "Brello — HRMS, Attendance & Indian Payroll",
    template: "%s | Brello HRMS",
  },
  description:
    "Unified HRMS for Indian teams: Email OTP authentication, geo-fenced attendance, leave policies, offer portals, and PF/ESI/PT/TDS payroll runs.",
  keywords: [
    "HRMS India",
    "Indian payroll software",
    "attendance tracking",
    "leave management",
    "PF ESI TDS payroll",
    "Brello HRMS",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://brello.co.in",
    siteName: "Brello HRMS",
    title: "Brello — HRMS, Attendance & Indian Payroll",
    description:
      "Email OTP auth, geo-fenced attendance, leave policies, offer portals, and PF/ESI/PT/TDS payroll in one unified system.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brello — HRMS, Attendance & Indian Payroll",
    description:
      "Email OTP auth, geo-fenced attendance, leave policies, offer portals, and PF/ESI/PT/TDS payroll in one unified system.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
