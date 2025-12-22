import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI AGENTS | PRESTYJ",
  description: "Get custom AI solutions built for your exact workflows. No templates, no compromises. From legacy system integration to proprietary data advantages - in 8-16 weeks.",
  keywords: ["custom AI development", "bespoke AI solutions", "AI integration", "enterprise AI", "PRESTYJ", "workflow automation"],
  icons: {
    icon: '/floating-p.svg',
  },
  openGraph: {
    title: "Custom AI Development | PRESTYJ",
    description: "Bespoke AI solutions tailored to your workflows, data, and industry requirements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${manrope.variable} ${inter.variable} font-sans antialiased bg-[#121212] text-[#ececec]`}
      >
        {children}
      </body>
    </html>
  );
}
