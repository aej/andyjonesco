import PageHeader from "@/components/page-header";
import Image from "next/image";

import fernLogo from "../../../public/fern-logo.svg";
import coconutLogo from "../../../public/coconut-logo.svg";
import vimrLogo from "../../../public/vimr-logo.webp";
import growthStreetLogo from "../../../public/growth-street-logo.png";
import letoLogo from "../../../public/leto-logo.webp";
import brightBlueConsultingLogo from "../../../public/brightblue-consulting-logo.jpeg";

import { portfolioMeta } from "../portfolio-meta";

export const metadata = portfolioMeta(
  "Product engineering and distributed systems · Andy Jones",
  "My engineering work at Fanatics, from real-time commerce architecture to developer automation, plus earlier work in product discovery and finance.",
  "/work"
);

function WorkCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-blue-200/20 bg-blue-950/25">
      <div className="p-6">
        <div className="flex place-content-center">
          <div className="flex flex-col items-center space-y-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <a className="text-blue-200 hover:underline" href="/">← Andy Jones</a>
      <PageHeader title="Work and projects" />
      <section className="mt-10 space-y-4 leading-7 text-slate-300">
        <h2 className="text-2xl text-white">Fanatics</h2>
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
      </section>
      <div className="mt-10 grid grid-cols-1 gap-8">
        <WorkCard>
          <Image alt="Fern" className="my-3 rounded-lg bg-white/95 p-3" src={fernLogo} height={90} />
          <h2 id="fern" className="scroll-mt-48 font-semibold text-white">Fern Technologies · Co-founder · 2022–23</h2>
          <p className="leading-7 text-slate-300">
            We started Fern to explore how teams organise UX research.
            I interviewed prospective customers at length to understand where
            they struggled, built an MVP and explored fundraising.
            The project stayed at the exploratory stage.
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Coconut" className="my-3 rounded-lg bg-white/95 p-3" src={coconutLogo} height={50} />
          <p className="leading-7 text-slate-300">
            An accounting and tax platform for freelancers and self-employed
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="vimr" src={vimrLogo} height={130} />
          <p className="leading-7 text-slate-300">
            A cash-management solution for businesses wanting to unlock higher
            credit limits through smarter insights
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Growth Street" src={growthStreetLogo} height={90} />
          <p className="leading-7 text-slate-300">
            Fast and flexible overdrafts for growing businesses
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Leto" src={letoLogo} height={90} />
          <p className="leading-7 text-slate-300">
            Startup studio building innovative technology products
          </p>
        </WorkCard>
        <WorkCard>
          <Image
            alt="Brightblue Consulting"
            src={brightBlueConsultingLogo}
            height={90}
          />
          <p className="leading-7 text-slate-300">
            A consultancy helping companies evaluate their marketing spend.
          </p>
        </WorkCard>
      </div>
    </>
  );
}
