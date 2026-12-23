import type { ReactNode } from "react";
import { copy, type Locale, type PageKey } from "./content";
import Header from "./Header";

export default function SiteLayout({
  children,
  locale,
  currentPage,
}: {
  children: ReactNode;
  locale: Locale;
  currentPage: PageKey;
}) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {locale === "en" ? "Skip to content" : "Pular para o conteúdo"}
      </a>
      <Header locale={locale} currentPage={currentPage} />
      <main id="main-content" className="main-content">
        {children}
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Lucas Aires</span>
        <span>{copy[locale].footer}</span>
        <a href="mailto:lucasaires13@gmail.com">lucasaires13@gmail.com</a>
      </footer>
    </div>
  );
}