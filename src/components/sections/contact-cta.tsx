
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="bg-[#252525] py-16 text-white sm:py-20 lg:py-24">
      <div className="container">
        <div className="mx-auto max-w-4xl text-center">
          <span className="section-label">Let&apos;s Work Together</span>

          <h2 className="mt-6 text-3xl font-light leading-tight min-[375px]:text-4xl sm:text-5xl md:text-6xl">
            Have a vision for your{" "}
            <span className="font-serif italic text-[#b08d57]">
              next project?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/65 md:text-lg">
            Whether you are transforming an existing space or planning a new
            development, Lumura Talsden is ready to help bring your vision to
            life.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-[#b08d57] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#967343] sm:gap-3 sm:px-8"
            >
              Discuss Your Project
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}