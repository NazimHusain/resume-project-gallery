import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/portfolio/PageHero";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { assets, projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Nazim Husain" },
      { name: "description", content: "Explore Nazim Husain's NetSight, MIS Portal, Sole Strategies, and Metro Ride software projects." },
      { property: "og:title", content: "Software Projects by Nazim Husain" },
      { property: "og:description", content: "Full-stack platforms, network automation, reporting dashboards, campaign software, and e-commerce." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.projects },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.projects },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <>
      <PageHero title="Real challenges. Reliable solutions." image={assets.projects} imageAlt="Digital project illustration" titleSize="large">
        <p className="mt-3 text-xl lg:text-2xl">Selected projects from my professional experience</p>
        <p className="mt-8 lg:text-xl">
          With great pride and passion, I showcase production systems built for network automation, business reporting, political campaigns, and e-commerce. Each project brings reliable backend engineering and useful experiences together.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <SectionHeading>Projects</SectionHeading>
        <p className="mb-12 max-w-6xl text-xl leading-relaxed lg:text-2xl">
          These selected projects come directly from my professional experience. Explore each overview, then open its detailed work-experience entry to learn about the features, integrations, security, and results.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} id={project.slug} className="project-detail overflow-hidden rounded-2xl bg-card">
              <div className="flex h-60 items-center justify-center bg-hero p-6">
                <img className="h-full w-full object-contain" src={project.image} alt={`${project.title} illustration`} width={400} height={240} loading="lazy" />
              </div>
              <div className="p-7">
                <h2 className="font-rubik text-2xl font-bold">{project.title}</h2>
                <p className="mt-1 font-montserrat font-medium text-purple-dark">{project.subtitle}</p>
                <div className="my-4 flex flex-wrap gap-2">{project.technologies.map((technology) => <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-purple-dark" key={technology}>{technology}</span>)}</div>
                <p className="mt-3 font-montserrat leading-relaxed">{project.description}</p>
                <p className="mt-3 font-montserrat text-sm leading-relaxed">{project.details}</p>
                <Link
                  to="/about"
                  hash={project.anchor}
                  className="mt-5 inline-block rounded-md bg-mobile px-4 py-2 font-montserrat text-on-dark transition-colors hover:bg-gold-dark"
                >
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
