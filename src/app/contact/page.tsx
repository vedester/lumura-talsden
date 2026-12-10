"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
} from "lucide-react";

const services = [
  "Interior Design",
  "Construction Management",
  "Project Management",
  "General Enquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Project Enquiry - ${form.service}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone}\n` +
        `Service: ${form.service}\n\n` +
        `Project Details:\n${form.message}`
    );

    window.location.href = `mailto:vedester@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1c1c1c] py-20 text-white sm:py-28 lg:py-32">
        <div className="container">
          <div className="max-w-4xl">
            <span className="section-label">
              Get In Touch
            </span>

            <h1 className="mt-6 text-4xl font-light leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Let&apos;s bring your{" "}
              <span className="font-serif italic text-[#b08d57]">
                vision to life.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              Have a project in mind? Whether you are designing a
              new space, planning a construction project, or need
              professional project management, we would love to
              hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/254745389833"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#b08d57] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#967343]"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>

              <a
                href="tel:+254745389833"
                className="inline-flex items-center gap-3 border border-white/20 px-6 py-4 text-sm font-medium text-white transition-colors hover:border-[#b08d57] hover:text-[#b08d57]"
              >
                <Phone size={18} />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information and Form */}
      <section className="bg-background py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Contact Details */}
            <div>
              <span className="section-label">
                Contact Information
              </span>

              <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
                We&apos;re here to help you get started.
              </h2>

              <p className="mt-5 text-sm leading-7 text-secondary">
                Reach out through any of the channels below.
                We look forward to discussing your project.
              </p>

              <div className="mt-10 space-y-7">
                <a
                  href="mailto:vedester@gmail.com"
                  className="group flex items-start gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-[#b08d57] transition-colors group-hover:bg-[#b08d57] group-hover:text-white">
                    <Mail size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                      Email
                    </p>
                    <p className="mt-2 text-sm font-medium transition-colors group-hover:text-[#b08d57]">
                      vedester@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+254745389833"
                  className="group flex items-start gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-[#b08d57] transition-colors group-hover:bg-[#b08d57] group-hover:text-white">
                    <Phone size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                      Phone
                    </p>
                    <p className="mt-2 text-sm font-medium transition-colors group-hover:text-[#b08d57]">
                      0745 389 833
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/254745389833"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-[#b08d57] transition-colors group-hover:bg-[#b08d57] group-hover:text-white">
                    <MessageCircle size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                      WhatsApp
                    </p>
                    <p className="mt-2 text-sm font-medium transition-colors group-hover:text-[#b08d57]">
                      Chat with us directly
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-border text-[#b08d57]">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                      Location
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      Kenya
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 border-l-2 border-[#b08d57] bg-muted/40 p-6">
                <p className="font-serif text-xl italic">
                  &ldquo;Every great space begins with a
                  conversation.&rdquo;
                </p>

                <p className="mt-3 text-xs uppercase tracking-[0.15em] text-secondary">
                  Lumura Talsden
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="border border-border bg-card p-6 sm:p-10">
              <div>
                <span className="section-label">
                  Project Enquiry
                </span>

                <h2 className="mt-5 font-serif text-3xl">
                  Tell us about your project
                </h2>

                <p className="mt-4 text-sm leading-7 text-secondary">
                  Complete the form below to prepare an enquiry
                  email. We&apos;ll be happy to hear from you.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Full Name *
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          name: e.target.value,
                        })
                      }
                      placeholder="Your full name"
                      className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-[#b08d57]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email Address *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      placeholder="you@example.com"
                      className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-[#b08d57]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                    placeholder="Your phone number"
                    className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-[#b08d57]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-sm font-medium"
                  >
                    Service Interested In *
                  </label>

                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        service: e.target.value,
                      })
                    }
                    className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-[#b08d57]"
                  >
                    <option value="">
                      Select a service
                    </option>

                    {services.map((service) => (
                      <option
                        key={service}
                        value={service}
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Project Details *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                    placeholder="Tell us a little about your project, goals, or requirements..."
                    className="w-full resize-y border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-[#b08d57]"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 bg-[#b08d57] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#967343]"
                >
                  Prepare Enquiry Email
                  <Send
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center text-xs leading-6 text-secondary">
                  Your default email application will open
                  with your enquiry details ready to send.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#f5f2ec] py-16 text-[#1c1c1c] sm:py-20">
        <div className="container text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Not sure where to start?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#555]">
            Let&apos;s have a conversation about your ideas
            and explore how we can make them a reality.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center gap-3 border border-[#b08d57] px-6 py-4 text-sm font-medium transition-colors hover:bg-[#b08d57] hover:text-white"
            >
              Explore Our Services
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
