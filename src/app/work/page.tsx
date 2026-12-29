import PageHeader from "@/components/page-header";
import { portfolioMeta } from "../portfolio-meta";

export const metadata = portfolioMeta(
  "Product engineering and distributed systems · Andy Jones",
  "My engineering work at Fanatics, from real-time commerce architecture to developer automation, plus earlier work in product discovery and finance.",
  "/work"
);

function WorkCard({ name, logo, children }: {
  name: string;
  logo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="company">
      <img src={logo} alt={name} width="160" height="88" />
      <div>{children}</div>
    </section>
  );
}

export default function WorkPage() {
  return (
    <>
      <a className="text-blue-200 hover:underline" href="/">← Andy Jones</a>
      <PageHeader title="Work and projects" />
      <div className="mt-10 grid gap-5">
        <WorkCard name="Fanatics" logo="/fanatics.png">
          <h2>Fanatics</h2>
          <p>
            I help teams decide how to build real-time commerce features and
            write the code behind them. I work with engineers on the architecture
            of the distributed systems that support those features.
          </p>
          <p>
            I use coding agents to explore implementation options and automate
            repetitive development tasks. I review the changes, test edge cases
            and check the result against the original product problem.
          </p>
          <ul className="text-sm leading-7">
            <li>Principal Engineer · March 2026 – present</li>
            <li>Senior Staff Software Engineer · November 2024 – February 2026</li>
            <li>Contractor · September 2023 – November 2024</li>
          </ul>
        </WorkCard>
        <WorkCard name="Fern" logo="/fern-logo.svg">
          <h2 id="fern">Fern Technologies · Co-founder · 2022–23</h2>
          <p>
            We started Fern to explore how teams organise UX research.
            I interviewed prospective customers at length to understand where
            they struggled, built an MVP and explored fundraising.
            The project stayed at the exploratory stage.
          </p>
        </WorkCard>
        <WorkCard name="Coconut" logo="/coconut-logo.svg">
          <p>
            An accounting and tax platform for freelancers and self-employed
          </p>
        </WorkCard>
        <WorkCard name="Vimr" logo="/vimr-logo.webp">
          <p>
            A cash-management solution for businesses wanting to unlock higher
            credit limits through smarter insights
          </p>
        </WorkCard>
        <WorkCard name="Growth Street" logo="/growth-street-logo.png">
          <p>
            Fast and flexible overdrafts for growing businesses
          </p>
        </WorkCard>
        <WorkCard name="Leto" logo="/leto-logo.webp">
          <p>
            Startup studio building innovative technology products
          </p>
        </WorkCard>
        <WorkCard name="Brightblue Consulting" logo="/brightblue-consulting-logo.jpeg">
          <p>
            A consultancy helping companies evaluate their marketing spend.
          </p>
        </WorkCard>
      </div>
    </>
  );
}
