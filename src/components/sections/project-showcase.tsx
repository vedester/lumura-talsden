
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Contemporary Residence",
    category: "RESIDENTIAL INTERIOR",
    location: "Residential",
    image: "/images/projects/contemporary-residence.jpg",
    href: "/project-management",
  },
  {
    title: "Bespoke Kitchen Design",
    category: "INTERIOR DESIGN",
    location: "Interior",
    image: "/images/projects/bespoke-kitchen.jpg",
    href: "/interior-design",
  },
  {
    title: "Modern Building Development",
    category: "CONSTRUCTION MANAGEMENT",
    location: "Construction",
    image: "/images/projects/modern-development.jpg",
    href: "/construction-management",
  },
];

export default function ProjectShowcase() {
  return (
    <section className="section-padding bg-[#eeece6]">
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:mb-14 md:flex-row md:items-end">
          <div>
            <span className="section-label">Selected Work</span>

            <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight min-[375px]:text-4xl sm:text-5xl">
              Spaces shaped by
              <br />
              <span className="text-accent">purpose and precision.</span>
            </h2>
          </div>

          <Link
            href="/project-management"
            className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent"
          >
            Explore Our Projects
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              href={project.href}
              key={project.title}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${project.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
              </div>

              <div className="flex items-start justify-between gap-4 border-b border-border py-5">
                <div>
                  <span className="text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                    {project.category}
                  </span>

                  <h3 className="mt-2 font-serif text-xl">
                    {project.title}
                  </h3>
                </div>

                <ArrowUpRight
                  size={20}
                  className="mt-2 shrink-0 text-secondary transition-colors group-hover:text-accent"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
