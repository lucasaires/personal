"use client";

import Link from "next/link";
import { useState } from "react";
import { copy, pagePath, type Locale, type PageKey } from "./content";

export default function Header({
  locale,
  currentPage,
}: {
  locale: Locale;
  currentPage: PageKey;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const text = copy[locale];
  const links: { page: Exclude<PageKey, "home">; label: string }[] = [
    { page: "about", label: text.nav.about },
    { page: "projects", label: text.nav.projects },
    { page: "contact", label: text.nav.contact },
  ];
  const otherLocale = locale === "en" ? "pt-BR" : "en";
  const localeHref = pagePath(otherLocale, currentPage);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="wordmark"
          href={pagePath(locale, "home")}
          onClick={() => setIsOpen(false)}
          aria-label={locale === "en" ? "Lucas Aires — home" : "Lucas Aires — início"}
        >
          LA<span>.</span>
        </Link>

        <nav
          className="desktop-nav"
          aria-label={locale === "en" ? "Main navigation" : "Navegação principal"}
        >
          {links.map(({ page, label }) => (
            <Link
              key={page}
              href={pagePath(locale, page)}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <Link className="language-switch" href={localeHref} lang={otherLocale}>
            {text.language}
          </Link>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? text.menuClose : text.menuOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label={locale === "en" ? "Main navigation" : "Navegação principal"}
        hidden={!isOpen}
      >
        {links.map(({ page, label }) => (
          <Link
            key={page}
            href={pagePath(locale, page)}
            aria-current={currentPage === page ? "page" : undefined}
            onClick={() => setIsOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link
          href={localeHref}
          lang={otherLocale}
          onClick={() => setIsOpen(false)}
        >
          {text.languageLabel}
        </Link>
      </nav>
    </header>
  );
}