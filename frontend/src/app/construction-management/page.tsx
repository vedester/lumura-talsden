
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";

const capabilities = [
  {
    number: "01",
    title: "Site Supervision",
    description:
      "Professional oversight of construction activities to ensure work aligns with approved plans, specifications, and quality expectations.",
  },
  {
    number: "02",
    title: "Quality Control",
    description:
      "A structured approach to maintaining workmanship standards, reviewing materials, and monitoring construction quality.",
  },
  {
    number: "03",
    title: "Resource Coordination",
    description:
      "Coordinating teams, materials, and construction activities to support an organized and efficient project environment.",
  },
  {
    number: "04",
    title: "Safety & Compliance",
    description:
      "Promoting safe site practices and supporting adherence to applicable construction requirements and standards.",
  },
];

const principles = [
  "Structured site coordination",
  "Quality-focused supervision",
  "Clear communication",
  "Responsible resource management",
];

export default function ConstructionManagementPage() {
  return (
    <>
      <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#252525]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('/images/construction/construction-management.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#1c1c1c] via-[#1c1c1c]/80 to-transparent" />

        <div className="container relative z-10 py-24">
          <span className="section-label">Construction Management</span>

          <h1 className="mt-6 max-w-3xl text-5xl font-light leading-tight text-white md:text-7xl">
            Built with{" "}
            <span className="font-serif italic text-[#b08d57]">
              precision
            </span>
            . Managed with purpose.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/65 md:text-lg">
            We bring structure, coordination, and quality-focused oversight
            to construction projects, helping turn approved plans into
            well-executed spaces.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 border border-[#b08d57] bg-[#b08d57] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#967343] hover:bg-[#967343]"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="max-w-3xl">
            <span className="section-label">Our Capabilities</span>

            <h2 className="mt-5 text-3xl font-light leading-tight md:text-5xl">
              Bringing every stage{" "}
              <span className="font-serif italic text-[#b08d57]">
                together.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-secondary">
              Construction requires coordination across people, materials,
              processes, and timelines. Our management approach emphasizes
              clear direction, consistent oversight, and attention to detail.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className="border border-border bg-surface p-8 transition-all duration-300 hover:border-[#b08d57] md:p-10"
              >
                <span className="text-xs tracking-[0.2em] text-accent">
                  {capability.number}
                </span>

                <h3 className="mt-5 text-2xl font-light">
                  {capability.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-secondary">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-white">
            <Image
              src="/images/construction/construction-site.jpg"
              alt="Construction project site"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <span className="section-label">Our Commitment</span>

            <h2 className="mt-5 text-3xl font-light leading-tight md:text-5xl">
              A disciplined approach to{" "}
              <span className="font-serif italic text-[#b08d57]">
                delivery.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-secondary">
              We value an organized construction process, collaborative
              working relationships, and careful attention to the details
              that contribute to successful project execution.
            </p>

            <ul className="mt-8 space-y-4">
              {principles.map((principle) => (
                <li key={principle} className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#b08d57]/15 text-[#b08d57]">
                    <Check size={14} />
                  </span>
                  <span className="text-sm text-foreground">{principle}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 border border-[#252525] px-7 py-4 text-sm font-medium transition-all duration-300 hover:bg-[#252525] hover:text-white"
            >
              Start a Conversation
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}