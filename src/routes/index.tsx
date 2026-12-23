import { createFileRoute, Link } from "@tanstack/react-router";
import type { IconType } from "react-icons";
import { FaAws, FaDocker, FaJs, FaPython, FaReact } from "react-icons/fa6";
import { SiDjango, SiPostgresql, SiRedis } from "react-icons/si";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

import profilePhoto from "@/assets/nazim-husain-profile.webp";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import { assets, profile, projects } from "@/lib/portfolio-data";

const homeSkills: { name: string; icon: IconType; color: string }[] = [
  { name: "Python", icon: FaPython, color: "text-tech-blue" },
  { name: "Django", icon: SiDjango, color: "text-tech-green" },
  { name: "React", icon: FaReact, color: "text-tech-blue" },
  { name: "JavaScript", icon: FaJs, color: "text-tech-yellow" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-tech-blue" },
  { name: "AWS", icon: FaAws, color: "text-gold-dark" },
  { name: "Docker", icon: FaDocker, color: "text-tech-blue" },
  { name: "Redis", icon: SiRedis, color: "text-destructive" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nazim Husain | Full-Stack & Automation Engineer" },
      { name: "description", content: "Nazim Husain's portfolio: full-stack development, Django, React, network automation, cloud, and machine learning." },
      { property: "og:title", content: "Nazim Husain | Full-Stack & Automation Engineer" },
      { property: "og:description", content: "Explore Nazim Husain's software projects, technical skills, and professional experience." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.hero },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="portfolio-hero bg-hero px-6 pb-16 pt-32 text-on-dark lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow mb-6 text-gold">Python · Django · React · Automation</p>
            <p className="mb-3 text-xl text-on-dark/75">Hello, I'm Nazim Husain.</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Engineering software.<br /><span className="text-gold">Delivering impact.</span></h1>
            <p className="hero-copy mt-6 max-w-xl font-montserrat text-lg leading-relaxed">Full-Stack & Automation Engineer building reliable web applications, network automation platforms and data-driven dashboards.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={profile.resume} download="Nazim-Husain-Resume.pdf" className="recruiter-button"><ArrowDownToLine size={18} aria-hidden="true" /> Download Resume</a>
              <Link to="/projects" className="recruiter-button recruiter-button-outline">Explore My Work <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-5 text-sm text-on-dark/75"><span>Currently at Bharti Airtel</span><span>Manesar, India</span><Link to="/contact" className="text-gold underline underline-offset-4">Let's connect</Link></div>
          </div>
          <div className="portrait-panel mx-auto w-full max-w-sm">
            <img src={profilePhoto} alt="Nazim Husain" width={1200} height={1191} fetchPriority="high" className="aspect-square w-full object-contain" />
            <div className="portrait-caption"><p className="font-semibold">Full-Stack & Automation Engineer</p><p className="mt-1 text-sm text-on-dark/70">From business requirements to production.</p></div>
          </div>
        </div>
        <div className="impact-strip mx-auto mt-14 grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-3">
          <div><strong>≈20%</strong><p>Less manual configuration effort</p></div>
          <div><strong>20–35%</strong><p>Reduced database load through optimization</p></div>
          <div><strong>4 platforms</strong><p>Across telecom, reporting & commerce</p></div>
        </div>
      </section>

      <section className="bg-surface py-6">
        <div className="mx-auto my-12 max-w-7xl">
          <div className="px-6 py-2">
            <h2 className="font-rubik text-3xl font-medium lg:text-5xl">Skills and Technologies:</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 px-6 py-2 lg:grid-cols-3">
            <p className="font-rubik text-xl lg:col-span-2">
              A comprehensive overview of the technologies I use to build scalable full-stack systems, reliable REST APIs, network automation platforms, and data-driven applications.
            </p>
            <div className="flex items-center justify-center lg:justify-end">
              <Link to="/skills" className="rounded-md bg-purple-light px-4 py-1.5 font-montserrat text-on-dark transition-colors hover:bg-purple-dark">
                View All Skills
              </Link>
            </div>
          </div>
          <div className="my-4 grid grid-cols-2 gap-2 px-6 text-center lg:grid-cols-4">
            {homeSkills.map(({ name, icon: Icon, color }) => (
              <div key={name} className="interactive-card p-5">
                <div className="flex justify-center">
                  <Icon aria-hidden="true" className={`text-6xl lg:text-8xl ${color}`} />
                </div>
                <h3 className="my-2 font-montserrat text-2xl font-bold lg:text-3xl">{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero px-6 py-16 text-on-dark">
        <div className="mx-auto max-w-7xl">
        <p className="eyebrow text-gold">Selected professional work</p>
        <h2 className="mb-10 mt-3 font-rubik text-3xl font-semibold lg:text-5xl">Built for real-world challenges.</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => <ProjectPreview key={project.slug} project={project} />)}
        </div>
        </div>
      </section>

      <section className="mx-auto my-8 max-w-7xl">
        <h2 className="my-8 px-4 py-2 text-center font-rubik text-xl font-medium lg:text-3xl">
          Looking for an engineer who connects reliable software with business impact? Let's talk.
        </h2>
        <div className="grid grid-cols-1 gap-6 px-6 py-2 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <img alt="Web solutions illustration" className="aspect-square w-3/4 object-contain" src={assets.web} width={400} height={400} loading="lazy" />
          </div>
          <div>
            <h2 className="mb-4 bg-surface text-center font-rubik text-xl font-medium lg:text-3xl">Contact Me</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
