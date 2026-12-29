import { portfolioMeta } from "./portfolio-meta";

export const metadata = portfolioMeta(
  "Andy Jones · Principal Engineer at Fanatics",
  "Principal Engineer at Fanatics working on distributed systems and AI-native product engineering. Independent projects include Folio, One Big Album and Glowjar."
);

export default function Home() {
  return (
    <div className="portfolio">
      <header>
        <div className="quiet-orbit" aria-hidden="true"><span /><span /><span /><span /></div>
        <nav aria-label="Main">
          <a href="/work">Work</a>
          <a href="mailto:contact@andyjones.co">Email me ↗</a>
        </nav>
      </header>

      <section className="intro">
        <h1>Andy Jones</h1>
        <p>I’m a Principal Engineer at Fanatics, building distributed systems for real-time commerce. I use AI coding agents to try out product ideas, then test the software myself.</p>
      </section>

      <h2>Selected projects</h2>
      <div className="projects">
        <article>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M24 14Q15 8 4 10V36Q15 34 24 40Q33 34 44 36V10Q33 8 24 14V40" />
          </svg>
          <h3>Folio</h3>
          <p>Read stories in Italian, Spanish or English. Tap a word for its meaning in context and save it for practice.</p>
          <div className="links">
            <a href="https://learnwithfolio.com/">Try Folio ↗</a>
            <a href="https://apps.apple.com/gb/app/folio-learn-with-stories/id6847757413">App Store ↗</a>
          </div>
        </article>
        <article>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M5 14H38V40H5ZM11 8H44V34M5 34L16 23L23 30L28 25L38 35" />
            <circle cx="29" cy="21" r="2" />
          </svg>
          <h3>One Big Album</h3>
          <p>Collect photos and videos from weddings, birthdays and trips. Guests can contribute through a link or QR code without an app or account.</p>
          <div className="links">
            <small>Live</small>
            <a href="https://onebigalbum.com/home">Create an album ↗</a>
          </div>
        </article>
        <article>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path d="M14 6H34V12H14ZM16 12C16 18 9 17 9 25V36Q9 42 15 42H33Q39 42 39 36V25C39 17 32 18 32 12M24 20Q25 26 31 27Q25 28 24 34Q23 28 17 27Q23 26 24 20Z" />
          </svg>
          <h3>Glowjar</h3>
          <p>Save one good moment each day, alone or with friends. Open the jar on New Year’s Eve to read the year back together.</p>
          <small>iOS · In testing</small>
        </article>
      </div>

      <section className="career">
        <h2>Career</h2>
        <ol>
          <li><span>Mar 2026 – present</span>Principal Engineer · Fanatics</li>
          <li><span>Nov 2024 – Feb 2026</span>Senior Staff Software Engineer · Fanatics</li>
          <li><span>Sep 2023 – Nov 2024</span>Contractor · Fanatics</li>
          <li><span>2022 – 2023</span>Co-founder · Fern Technologies</li>
        </ol>
        <a href="/work">More about my work →</a>
      </section>

      <footer>
        <a href="mailto:contact@andyjones.co">contact@andyjones.co</a>
        <div className="links">
          <a href="https://github.com/aej">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/andy-jones-111/">LinkedIn ↗</a>
        </div>
      </footer>
    </div>
  );
}
