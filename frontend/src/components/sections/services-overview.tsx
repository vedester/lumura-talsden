// frontend/src/components/sections/services-overview.tsx


import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Interior Design",
    description:
      "Bespoke wardrobes, custom kitchens, and thoughtfully designed interiors that balance beauty, functionality, and timeless craftsmanship.",
    image: "/images/interior-design/bespoke-wardrobe.jpg",
    href: "/interior-design",
    category: "INTERIORS & FINISHES",
  },
  {
    number: "02",
    title: "Construction Management",
    description:
      "Professional construction coordination, site supervision, and quality-focused execution from planning through completion.",
    image: "/images/construction/construction-management.jpg",
    href: "/construction-management",
    category: "BUILDING & EXECUTION",
  },
  {
    number: "03",
    title: "Project Management",
    description:
      "Structured project delivery, strategic coordination, and careful oversight to turn complex ideas into successful outcomes.",
    image: "/images/projects/project-management.jpg",
    href: "/project-management",
    category: "PLANNING & DELIVERY",
  },
];

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-label">What We Do</span>

            <h2 className="mt-5 font-serif text-3xl leading-tight tracking-tight min-[375px]:text-4xl sm:text-5xl">
              Expertise that shapes
              <br />
              <span className="text-accent">exceptional spaces.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-secondary">
            From the first concept to the final detail, we bring together
            design, construction, and management expertise to deliver
            considered solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.number}
              href={service.href}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                <span className="absolute top-6 left-6 text-sm tracking-widest text-white/80">
                  {service.number}
                </span>

                <span className="absolute right-6 bottom-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRight size={20} />
                </span>
              </div>

              <div className="pt-6">
                <span className="text-[10px] font-medium tracking-[0.2em] text-accent uppercase">
                  {service.category}
                </span>

                <h3 className="mt-3 font-serif text-2xl tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-secondary">
                  {service.description}
                </p>

                <div className="mt-6 h-px w-full bg-border transition-colors duration-300 group-hover:bg-accent" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
