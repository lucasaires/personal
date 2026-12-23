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
    default: "Lucas Aires — Full Stack Developer",
    template: "%s | Lucas Aires",
  },
  description:
    "Lucas Aires is a Full Stack Developer working across software engineering, digital products, and web applications.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Lucas Aires",
    title: "Lucas Aires — Full Stack Developer",
    description:
      "Software engineering, digital products, and Full Stack development.",
  },
  twitter: {
    card: "summary",
    title: "Lucas Aires — Full Stack Developer",
    description:
      "Software engineering, digital products, and Full Stack development.",
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}