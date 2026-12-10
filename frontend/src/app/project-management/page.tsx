

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Project Planning",
    description:
      "We establish clear project objectives, timelines, budgets, and execution strategies to ensure every project begins with a solid foundation.",
  },
  {
    title: "Budget & Cost Management",
    description:
      "We monitor project costs, manage financial resources, and maintain budget transparency throughout the project lifecycle.",
  },
  {
    title: "Stakeholder Coordination",
    description:
      "We facilitate communication between clients, consultants, contractors, and other stakeholders to maintain alignment.",
  },
  {
    title: "Schedule & Progress Monitoring",
    description:
      "We track milestones, monitor progress, and address potential delays to keep projects moving efficiently.",
  },
];

const benefits = [
  "Clear project objectives and deliverables",
  "Effective communication and coordination",
  "Responsible budget and resource management",
  "Consistent progress monitoring",
  "Structured project execution",
];

export default function ProjectManagementPage() {
  return (
  
   
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[560px] items-center bg-[#252525] text-white">
          <div className="container relative z-10 py-24">
            <span className="section-label">
              Project Management
            </span>

            <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
              Bringing Every Project Together With{" "}
              <span className="text-[#b08d57]">
                Precision
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              We provide structured project management solutions
              that coordinate people, resources, timelines, and
              budgets to deliver projects with clarity and
              efficiency.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 bg-[#b08d57] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#967343]"
            >
              Discuss Your Project
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding">
          <div className="container">
            <div className="max-w-3xl">
              <span className="section-label">
                Our Expertise
              </span>

              <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
                Structured Management.
                <br />
                <span className="text-[#b08d57]">
                  Seamless Execution.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-[#6b6b65]">
                Our project management approach combines
                strategic planning, coordination, and continuous
                monitoring to help ensure that project goals are
                achieved.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className="border border-[#dedbd3] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="text-sm font-medium text-[#b08d57]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-5 font-serif text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[#6b6b65]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="section-padding bg-[#eeece6]">
          <div className="container grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#dedbd3]">
              <Image
                src="/images/projects/project-management.jpg"
                alt="Project planning and coordination"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <span className="section-label">
                Our Approach
              </span>

              <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
                Every Detail.
                <br />
                Every Milestone.
                <br />
                <span className="text-[#b08d57]">
                  Every Outcome.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-[#6b6b65]">
                We believe successful project delivery depends
                on careful planning, strong collaboration, and
                disciplined execution. Our approach is designed
                to provide clients with confidence and visibility
                at every stage.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-[#b08d57]"
                    />
                    <span className="text-[#6b6b65]">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 border border-[#252525] px-6 py-4 text-sm font-medium text-[#252525] transition-colors hover:bg-[#252525] hover:!text-white"
            >
              Start a Conversation
              <ArrowRight size={18} />
            </Link>
            </div>
          </div>
        </section>
      </main>

   
  );
}