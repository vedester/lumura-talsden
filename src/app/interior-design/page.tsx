
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Bespoke Wardrobes",
    description:
      "Custom-designed wardrobe solutions that combine elegant aesthetics, intelligent storage, and exceptional craftsmanship.",
    image: "/images/interior-design/bespoke-wardrobe.jpg",
  },
  {
    number: "02",
    title: "Custom Kitchens",
    description:
      "Thoughtfully designed kitchens that balance functionality, refined finishes, and timeless architectural appeal.",
    image: "/images/interior-design/bespoke-kitchen.jpg",
  },
  {
    number: "03",
    title: "Interior Space Planning",
    description:
      "Purposeful layouts that optimize space, enhance movement, and create harmonious living environments.",
    image: "/images/interior-design/space-planning.jpg",
  },
];

const benefits = [
  "Personalized design concepts",
  "Thoughtful material selection",
  "Functional space optimization",
  "Attention to detail and finishing",
];

export default function InteriorDesignPage() {
  return (
    <>
      <section className="relative flex min-h-[60svh] sm:min-h-[65vh] items-center overflow-hidden bg-[#252525]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('/images/interior-design/hero-interior.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1c1c] via-[#1c1c1c]/75 to-transparent" />

        <div className="container relative z-10 py-16 sm:py-20 lg:py-24">
          <span className="section-label">Interior Design</span>

          <h1 className="mt-6 max-w-3xl text-4xl font-light leading-tight text-white min-[375px]:text-5xl sm:text-6xl md:text-7xl">
            Spaces shaped by{" "}
            <span className="font-serif italic text-[#b08d57]">
              elegance
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/65 md:text-lg">
            We transform interiors into thoughtfully curated environments
            through bespoke design, refined materials, and purposeful
            craftsmanship.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-[#b08d57] bg-[#b08d57] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#967343] hover:bg-[#967343]"
          >
            Discuss Your Interior
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl">
            <span className="section-label">Our Expertise</span>

            <h2 className="mt-5 text-3xl font-light leading-tight md:text-5xl">
              Designed around the way{" "}
              <span className="font-serif italic text-[#b08d57]">
                you live.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-secondary">
              Every interior begins with an understanding of your needs,
              preferences, and aspirations. Our design approach brings
              together aesthetics and functionality to create spaces
              with character.
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.number} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="mt-6">
                  <span className="text-xs tracking-[0.2em] text-accent">
                    {service.number}
                  </span>

                  <h3 className="mt-3 text-2xl font-light">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-secondary">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="section-label">Our Approach</span>

            <h2 className="mt-5 text-3xl font-light leading-tight md:text-5xl">
              Every detail has{" "}
              <span className="font-serif italic text-[#b08d57]">
                purpose.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-secondary">
              From the initial concept to the final finishing touches,
              we focus on creating cohesive interiors where every
              element contributes to the overall experience.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#b08d57]/15 text-[#b08d57]">
                    <Check size={14} />
                  </span>
                  <span className="text-sm text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 border border-[#252525] px-7 py-4 text-sm font-medium transition-all duration-300 hover:bg-[#252525] hover:text-white"
            >
              Start Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image
              src="/images/interior-design/bespoke-kitchen.jpg"
              alt="Contemporary bespoke kitchen interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}