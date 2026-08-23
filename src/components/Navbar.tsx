"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";

function ShoppingBagIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#f7f2e6]/90 shadow-lg shadow-navy-dark/10 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="relative z-[101] mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        <Link
          href="/"
          className="font-serif text-2xl font-semibold tracking-[0.25em] text-navy-dark lg:text-3xl"
        >
          DAUR
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-navy-dark/75 transition-colors hover:text-gold"
              >
                {"active" in link && link.active ? (
                  <>
                    <span className="text-gold">*</span>
                    {link.label}
                  </>
                ) : (
                  link.label
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Shopping bag"
            className="text-navy-dark/75 transition-colors hover:text-gold"
          >
            <ShoppingBagIcon />
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            className="flex flex-col gap-1.5 md:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span
              className={`block h-0.5 w-6 bg-gold transition-transform ${
                menuOpen
                  ? "translate-y-2 rotate-45"
                  : ""
              }`}
            />

            <span
              className={`block h-0.5 w-6 bg-gold transition-opacity ${
                menuOpen
                  ? "opacity-0"
                  : ""
              }`}
            />

            <span
              className={`block h-0.5 w-6 bg-gold transition-transform ${
                menuOpen
                  ? "-translate-y-2 -rotate-45"
                  : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="relative z-[100] border-t border-gold/20 bg-[#f7f2e6]/95 px-6 py-6 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium uppercase tracking-[0.2em] text-navy-dark/80 transition-colors hover:text-gold"
                >
                  {"active" in link && link.active
                    ? `*${link.label}`
                    : link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}