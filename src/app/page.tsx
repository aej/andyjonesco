export const metadata = {
  title: "Andy Jones · Principal Engineer at Fanatics",
  description: "I build real-time commerce systems at Fanatics. I also made Folio, a language reader, and co-founded Fern Technologies.",
  alternates: { canonical: "https://andyjones.co" },
};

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
        <p>I build real-time commerce systems as a Principal Engineer at Fanatics. Outside work, I make tools for learning languages.</p>
      </section>

      <h2>Selected projects</h2>
      <div className="projects">
        <article>
          <div className="sample story" aria-hidden="true">
            <span lang="it">La città si <mark>sveglia</mark>.</span>
            <span>wakes up</span>
          </div>
          <div className="details">
            <h3>Folio</h3>
            <p>I built a reader for Italian, Spanish and English. Tap a word to see what it means in that sentence, then save it for practice.</p>
            <div className="links">
              <a href="https://learnwithfolio.com/">Try the reader ↗</a>
              <a href="https://apps.apple.com/gb/app/folio-learn-with-stories/id6847757413">App Store ↗</a>
            </div>
          </div>
        </article>
        <article>
          <div className="sample fern" aria-hidden="true" />
          <div className="details">
            <h3>Fern Technologies</h3>
            <p>I co-founded Fern and built its first product to help teams organise customer research. I also worked on discovery, sales and fundraising.</p>
            <div className="links">
              <a href="/work#fern">My role at Fern →</a>
            </div>
          </div>
        </article>
      </div>

      <footer>
        <a href="mailto:contact@andyjones.co">contact@andyjones.co</a>
        <a href="https://github.com/aej">GitHub ↗</a>
      </footer>
    </div>
  );
}
