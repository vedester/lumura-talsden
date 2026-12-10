
"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Interior Design",
    href: "/interior-design",
  },
  {
    label: "Construction Management",
    href: "/construction-management",
  },
  {
    label: "Project Management",
    href: "/project-management",
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    `relative whitespace-nowrap py-2 text-sm transition-colors duration-300
    after:absolute after:bottom-0 after:left-0 after:h-[2px]
    after:bg-accent after:transition-all after:duration-300
    ${
      isActive(href)
        ? "text-accent after:w-full font-medium"
        : "text-secondary after:w-0 hover:text-accent hover:after:w-full"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex flex-col leading-none"
          aria-label="Lumura Talsden homepage"
        >
          <span className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
            Lumura <span className="text-accent">Talsden</span>
          </span>

          <span className="mt-1 text-[9px] tracking-[0.28em] text-secondary uppercase">
            Design · Build · Manage
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex 2xl:gap-8"
        >
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={navLinkClass(item.href)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          className={`hidden items-center gap-2 whitespace-nowrap border border-[#b08d57] px-4 py-3 text-sm font-medium text-white transition-all duration-300 xl:inline-flex ${
            pathname === "/contact"
              ? "bg-[#967343]"
              : "bg-[#b08d57] hover:border-[#967343] hover:bg-[#967343]"
          }`}
        >
          Discuss a Project
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex items-center justify-center p-2 text-primary transition-colors hover:text-accent xl:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background xl:hidden"
        >
          <div className="container flex flex-col py-4">
            {navigation.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-border py-4 text-sm transition-colors duration-300 ${
                    active
                      ? "border-l-2 border-l-accent pl-3 font-medium text-accent"
                      : "text-secondary hover:pl-3 hover:text-accent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={closeMenu}
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={`mt-4 inline-flex items-center justify-center gap-2 px-5 py-4 text-sm font-medium text-white transition-colors ${
                pathname === "/contact"
                  ? "bg-[#967343]"
                  : "bg-[#b08d57] hover:bg-[#967343]"
              }`}
            >
              Discuss a Project
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
