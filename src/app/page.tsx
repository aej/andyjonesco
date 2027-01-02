import { JsonLd } from "@/components/json-ld";
import {
  CAREER_SUMMARY,
  SELECTED_PROJECTS,
  SITE_PROFILE,
  SITE_URL,
} from "@/lib/site-data";
import { portfolioMeta } from "./portfolio-meta";

export const metadata = portfolioMeta(
  `${SITE_PROFILE.name} · ${SITE_PROFILE.role}`,
  SITE_PROFILE.tagline
);

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_PROFILE.name,
      description: SITE_PROFILE.tagline,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_PROFILE.name,
      url: SITE_URL,
      email: `mailto:${SITE_PROFILE.email}`,
      jobTitle: "Principal Engineer",
      worksFor: {
        "@type": "Organization",
        name: "Fanatics",
      },
      sameAs: [SITE_PROFILE.links.github, SITE_PROFILE.links.linkedin],
    },
  ],
};

export default function Home() {
  return (
    <div className="portfolio">
      <JsonLd data={homeJsonLd} />
      <header>
        <div className="quiet-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <nav aria-label="Main">
          <a href="/work">Work</a>
          <a href={`mailto:${SITE_PROFILE.email}`}>Email me ↗</a>
        </nav>
      </header>

      <section className="intro">
        <h1>{SITE_PROFILE.name}</h1>
        <p>{SITE_PROFILE.intro}</p>
      </section>

      <h2>Selected projects</h2>
      <div className="projects">
        {SELECTED_PROJECTS.map((project) => (
          <article key={project.name}>
            <img src={project.icon} alt="" width="56" height="56" />
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="links">
              {project.status ? <small>{project.status}</small> : null}
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-label={link.ariaLabel}
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>

      <section className="career">
        <h2>Career</h2>
        <ol>
          {CAREER_SUMMARY.map((item) => (
            <li key={`${item.period}-${item.role}`}>
              <span>{item.period}</span>
              {item.role}
            </li>
          ))}
        </ol>
        <a href="/work">More about my work →</a>
      </section>

      <footer>
        <a href={`mailto:${SITE_PROFILE.email}`}>{SITE_PROFILE.email}</a>
        <div className="links">
          <a href={SITE_PROFILE.links.github}>GitHub ↗</a>
          <a href={SITE_PROFILE.links.linkedin}>LinkedIn ↗</a>
          <a href="/llms.txt">llms.txt</a>
        </div>
      </footer>
    </div>
  );
}
