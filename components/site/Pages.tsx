import Image from "next/image";
import Link from "next/link";
import { copy, pagePath, type Locale } from "./content";
import SiteLayout from "./SiteLayout";

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro">{intro}</p>
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const home = text.home;
  const projects = text.projects.items.slice(0, 3);

  return (
    <SiteLayout locale={locale} currentPage="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot" />{home.eyebrow}</p>
            <p className="hero-name">Lucas Aires</p>
            <h1 id="hero-title">{home.title}</h1>
            <p className="hero-copy">{home.intro}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={pagePath(locale, "projects")}>
                {home.primaryAction}<span aria-hidden="true">↗</span>
              </Link>
              <Link className="text-link" href={pagePath(locale, "contact")}>
                {home.secondaryAction}<span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-image-wrap">
              <Image
                src="https://avatars.githubusercontent.com/u/29777714?v=4"
                alt="Lucas Aires"
                width={320}
                height={320}
                priority
                sizes="(max-width: 700px) 96px, (max-width: 1100px) 28vw, 320px"
              />
            </div>
            <figcaption>
              <span className="eyebrow">{locale === "en" ? "Software engineer" : "Engenharia de software"}</span>
              <strong>Lucas Aires</strong>
            </figcaption>
          </figure>
        </div>
        <div className="hero-index" aria-hidden="true">01 / 04</div>
      </section>

      <section className="current-strip" aria-label={home.currentLabel}>
        <span className="eyebrow">{home.currentLabel}</span>
        <strong>{home.currentRole}</strong>
        <span>{home.currentPeriod}</span>
      </section>

      <section className="manifesto">
        <p className="eyebrow">{home.focusLabel}</p>
        <div>
          <h2>{home.focusTitle}</h2>
          <p>{home.focusText}</p>
          <Link className="text-link" href={pagePath(locale, "about")}>
            {text.nav.about}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="selected-work" aria-labelledby="selected-work-title">
        <div className="section-topline">
          <div>
            <p className="eyebrow">{home.selectedLabel}</p>
            <h2 id="selected-work-title">{home.selectedTitle}</h2>
          </div>
          <Link className="text-link desktop-only" href={pagePath(locale, "projects")}>
            {home.viewProjects}<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="work-list">
          {projects.map((project) => (
            <article className="work-row" key={project.number}>
              <span className="work-number">{project.number}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.website ? (
                <a
                  className="work-arrow"
                  href={project.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${text.projects.websiteLabel}: ${project.title}`}
                >
                  <span aria-hidden="true">↗</span>
                </a>
              ) : <span className="work-arrow" aria-hidden="true">—</span>}
            </article>
          ))}
        </div>
        <Link className="text-link mobile-only" href={pagePath(locale, "projects")}>
          {home.viewProjects}<span aria-hidden="true">↗</span>
        </Link>
      </section>

      <PersonStructuredData />
    </SiteLayout>
  );
}

function PersonStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lucas Aires",
    jobTitle: "Full Stack Developer",
    sameAs: [
      "https://github.com/lucasaires",
      "https://www.linkedin.com/in/lucas-aires-6571a9125/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const text = copy[locale].about;

  return (
    <SiteLayout locale={locale} currentPage="about">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <section className="education-block">
        <p className="eyebrow">{text.educationLabel}</p>
        <div>
          <h2>{text.educationTitle}</h2>
          <p>{text.educationText}</p>
        </div>
      </section>

      <section className="experience-section">
        <div className="section-topline">
          <div>
            <p className="eyebrow">{text.experienceLabel}</p>
            <h2>{text.experienceTitle}</h2>
          </div>
        </div>
        <article className="current-experience">
          <div className="experience-heading">
            <div>
              <h3>Globo</h3>
              <p>{text.role}</p>
            </div>
            <span>09/2024 — {text.present}</span>
          </div>
          <p>{text.globoSummary}</p>
          <p>{text.globoDetails}</p>
          <p className="highlight-note">{text.hackathon}</p>
        </article>
        <article className="featured-case-study">
          <p className="eyebrow">{text.bndesEyebrow}</p>
          <h3>{text.bndesTitle}</h3>
          <p className="case-study-intro">{text.bndesIntro}</p>
          <ul>
            {text.bndesContributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </article>
        <div className="previous-experience">
          <p className="eyebrow">{text.previousLabel}</p>
          <ul>
            {text.companies.map((company) => (
              <li key={company.name}>
                <span>{company.name}</span>
                <span>{company.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="skills-section">
        <div className="section-topline">
          <div>
            <p className="eyebrow">{text.skillsLabel}</p>
            <h2>{text.skillsTitle}</h2>
            <p className="section-intro">{text.skillsIntro}</p>
          </div>
        </div>
        <div className="skill-groups">
          {text.skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

export function ProjectsPage({ locale }: { locale: Locale }) {
  const text = copy[locale].projects;

  return (
    <SiteLayout locale={locale} currentPage="projects">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <section className="projects-list" aria-label={text.eyebrow}>
        {text.items.map((project) => (
          <article className="project-entry" key={project.number}>
            <span className="work-number">{project.number}</span>
            <div className="project-copy">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              {project.website && (
                <a className="project-link" href={project.website} target="_blank" rel="noreferrer">
                  {text.websiteLabel}<span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <ul className="tag-list" aria-label={locale === "en" ? "Technologies" : "Tecnologias"}>
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <p className="editorial-note">{text.note}</p>
    </SiteLayout>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const text = copy[locale].contact;

  return (
    <SiteLayout locale={locale} currentPage="contact">
      <SectionHeading eyebrow={text.eyebrow} title={text.title} intro={text.intro} />
      <section className="contact-panel">
        <p className="eyebrow">{text.emailLabel}</p>
        <a className="contact-email" href="mailto:lucasaires13@gmail.com">
          lucasaires13@gmail.com<span aria-hidden="true">↗</span>
        </a>
        <a className="button button-primary" href="mailto:lucasaires13@gmail.com">
          {text.emailAction}<span aria-hidden="true">↗</span>
        </a>
        <p className="contact-note">{text.responseNote}</p>
      </section>
      <section className="social-section">
        <p className="eyebrow">{text.socialLabel}</p>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/lucas-aires-6571a9125/" target="_blank" rel="noreferrer">
            LinkedIn<span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/lucasaires" target="_blank" rel="noreferrer">
            GitHub<span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}