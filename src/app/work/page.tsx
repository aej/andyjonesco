import { JsonLd } from "@/components/json-ld";
import PageHeader from "@/components/page-header";
import {
  SITE_PROFILE,
  SITE_URL,
  WORK_ENTRIES,
  canonicalUrl,
} from "@/lib/site-data";
import { portfolioMeta } from "../portfolio-meta";

export const metadata = portfolioMeta(
  "Product engineering and distributed systems · Andy Jones",
  "My engineering work at Fanatics, from real-time commerce architecture to developer automation, plus earlier work in product discovery and finance.",
  "/work"
);

const workJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: canonicalUrl("/work"),
  name: "Work and projects · Andy Jones",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_PROFILE.name,
    url: SITE_URL,
    jobTitle: "Principal Engineer",
    worksFor: {
      "@type": "Organization",
      name: "Fanatics",
    },
  },
};

function WorkCard({
  name,
  logo,
  children,
}: {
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
      <JsonLd data={workJsonLd} />
      <a className="text-blue-200 hover:underline" href="/">
        ← Andy Jones
      </a>
      <PageHeader title="Work and projects" />
      <div className="mt-10 grid gap-5">
        {WORK_ENTRIES.map((entry) => (
          <WorkCard key={entry.name} name={entry.name} logo={entry.logo}>
            {entry.heading ? <h2 id={entry.id}>{entry.heading}</h2> : null}
            {entry.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {entry.roles?.length ? (
              <ul className="text-sm leading-7">
                {entry.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            ) : null}
          </WorkCard>
        ))}
      </div>
    </>
  );
}
