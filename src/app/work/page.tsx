import PageHeader from "@/components/page-header";
import Image from "next/image";

import fernLogo from "../../../public/fern-logo.svg";
import coconutLogo from "../../../public/coconut-logo.svg";
import vimrLogo from "../../../public/vimr-logo.webp";
import growthStreetLogo from "../../../public/growth-street-logo.png";
import letoLogo from "../../../public/leto-logo.webp";
import brightBlueConsultingLogo from "../../../public/brightblue-consulting-logo.jpeg";

function WorkCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-white dark:bg-white shadow">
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
          I work on distributed systems for real-time commerce. My tools include
          Elixir, Go, TypeScript and PostgreSQL. I also use AI coding agents
          in my development workflow.
        </p>
        <ul className="text-sm leading-7">
          <li>Principal Engineer · March 2026 – present</li>
          <li>Senior Staff Software Engineer · November 2024 – February 2026</li>
          <li>Contractor · September 2023 – November 2024</li>
        </ul>
      </section>
      <div className="mt-10 grid grid-cols-1 gap-8">
        <WorkCard>
          <Image alt="Fern" className="my-3" src={fernLogo} height={90} />
          <h2 id="fern" className="scroll-mt-48 font-semibold text-gray-900">Fern Technologies · Co-founder · 2022–23</h2>
          <p className="leading-7 text-gray-600">
            I built the MVP for a platform that helped teams organise research
            with their customers. I worked on product discovery, sales and fundraising.
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Coconut" className="my-3" src={coconutLogo} height={50} />
          <p className="leading-7 text-gray-600">
            An accounting and tax platform for freelancers and self-employed
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="vimr" src={vimrLogo} height={130} />
          <p className="leading-7 text-gray-600">
            A cash-management solution for businesses wanting to unlock higher
            credit limits through smarter insights
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Growth Street" src={growthStreetLogo} height={90} />
          <p className="leading-7 text-gray-600">
            Fast and flexible overdrafts for growing businesses
          </p>
        </WorkCard>
        <WorkCard>
          <Image alt="Leto" src={letoLogo} height={90} />
          <p className="leading-7 text-gray-600">
            Startup studio building innovative technology products
          </p>
        </WorkCard>
        <WorkCard>
          <Image
            alt="Brightblue Consulting"
            src={brightBlueConsultingLogo}
            height={90}
          />
          <p className="leading-7 text-gray-600">
            Predictive modelling and data science consultancy to help optimise
            spend and improve ROI
          </p>
        </WorkCard>
      </div>
    </>
  );
}
