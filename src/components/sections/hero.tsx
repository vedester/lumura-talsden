
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[70svh] sm:min-h-[80svh] lg:min-h-[85vh] items-center overflow-hidden bg-[#252525] text-white">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(20,20,20,0.88) 0%, rgba(20,20,20,0.55) 55%, rgba(20,20,20,0.15) 100%), url('/images/interior-design/hero-interior.jpg')",
        }}
      />

      {/* Hero content */}
      <div className="container relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <span className="mb-8 inline-flex items-center gap-3 text-xs font-medium tracking-[0.25em] text-[#C4A16A] uppercase">
            <span className="h-px w-10 bg-[#C4A16A]" />
            Design · Build · Manage
          </span>

          <h1 className="font-serif text-4xl leading-[1.15] font-medium tracking-tight min-[375px]:text-5xl sm:text-6xl lg:text-7xl">
            Crafting spaces.
            <br />
            <span className="text-[#C4A16A]">Building visions.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
            Thoughtfully designed interiors, expertly managed construction,
            and purposeful project delivery. We bring your vision to life
            with precision, quality, and timeless craftsmanship.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/interior-design"
              className="group inline-flex items-center gap-3 bg-[#B08D57] px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#967343]"
            >
              Explore Our Services
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
             className="inline-flex items-center gap-3 border border-[#b08d57] bg-transparent px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:border-[#967343] hover:bg-[#b08d57]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/60 md:flex">
        <span className="text-[10px] tracking-[0.2em] uppercase">
          Scroll to explore
        </span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>

      {/* Decorative vertical label */}
      <div className="absolute right-8 bottom-24 hidden rotate-180 text-[10px] tracking-[0.25em] text-white/50 uppercase [writing-mode:vertical-rl] lg:block">
        Lumura Talsden · Architecture & Interiors
      </div>
    </section>
  );
}
