

import Link from "next/link";

import { ArrowUpRight } from "lucide-react";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";

const services = [
  { label: "Interior Design", href: "/interior-design" },
  { label: "Construction Management", href: "/construction-management" },
  { label: "Project Management", href: "/project-management" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-white">
      <div className="container py-12 sm:py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-wide">
                Lumura Talsden
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-[#b08d57]">
                Design · Build · Manage
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              Creating exceptional spaces and delivering thoughtful construction
              and project management solutions with precision and purpose.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm text-[#b08d57] transition-colors hover:text-white"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Our Services
            </h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/55 transition-colors hover:text-[#b08d57]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Get in Touch
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-white/55">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#b08d57]"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href="mailto:vedester@gmail.com"
                  className="transition-colors hover:text-[#b08d57]"
                >
                  Email Us
                </a>
              </li>
            </ul>

          <div className="mt-6 flex items-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/55 transition-colors hover:text-[#b08d57]"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/55 transition-colors hover:text-[#b08d57]"
            >
              <FaFacebook size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/55 transition-colors hover:text-[#b08d57]"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Lumura Talsden. All rights reserved.
          </p>

          <p>Designed with purpose. Built with precision.</p>
        </div>
      </div>
    </footer>
  );
}