import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "../globals.css";

const manrope = Manrope({ variable: "--font-body", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  title: {
    default: "Lucas Aires — Desenvolvedor Full Stack",
    template: "%s | Lucas Aires",
  },
  description:
    "Lucas Aires é desenvolvedor Full Stack. Conheça sua trajetória em engenharia de software, produtos digitais e desenvolvimento de aplicações.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Lucas Aires",
    title: "Lucas Aires — Desenvolvedor Full Stack",
    description:
      "Engenharia de software, produtos digitais e desenvolvimento Full Stack.",
  },
  twitter: {
    card: "summary",
    title: "Lucas Aires — Desenvolvedor Full Stack",
    description:
      "Engenharia de software, produtos digitais e desenvolvimento Full Stack.",
  },
};

export default function PortugueseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}