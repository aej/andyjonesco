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
          <a href="/articles">Writing</a>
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
          <div className="sample server" aria-hidden="true">
            <pre><code><b>get</b> <i>&quot;/&quot;</i> <b>do</b>{"\n  "}send_resp(conn, <em>200</em>, <i>&quot;Hello, world!&quot;</i>){"\n"}<b>end</b></code></pre>
          </div>
          <div className="details">
            <h3>An Elixir web server</h3>
            <p>What does it take to serve a single request? I built a small server with Plug and Bandit and documented each step through to a release.</p>
            <div className="links">
              <a href="/articles/simple-elixir-webserver">Read the guide →</a>
              <a href="https://github.com/aej/simple-elixir-webserver">Source ↗</a>
            </div>
          </div>
        </article>
      </div>

      <section className="founder">
        <h2>Previously</h2>
        <h3>Co-founder, Fern Technologies</h3>
        <p>I built the first version of a platform for teams running customer research. I also interviewed prospective customers and worked on sales and fundraising.</p>
        <a href="/work">More about my work →</a>
      </section>
      <footer>
        <a href="mailto:contact@andyjones.co">contact@andyjones.co</a>
        <a href="https://github.com/aej">GitHub ↗</a>
      </footer>
    </div>
  );
}
