"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { footerLinks } from "@/lib/data";

function SocialIcon({ icon }: { icon: "instagram" | "youtube" }) {
  if (icon === "instagram") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="5"
        />

        <circle
          cx="12"
          cy="12"
          r="4"
        />

        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="6"
        width="20"
        height="12"
        rx="3"
      />

      <path
        d="M10 9.5v5l5-2.5-5-2.5z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Instagram",
    icon: "instagram" as const,
    href: "https://www.instagram.com/daurpvtltd?igsi=MWZuMm54Y3E1dGk0Zw==",
  },
  {
    label: "YouTube",
    icon: "youtube" as const,
    href: "https://www.youtube.com/@DAUR_1",
  },
];

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <footer className="relative border-t border-gold/20 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Footer Main Content */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-serif text-3xl font-semibold tracking-[0.25em] text-navy-dark"
            >
              DAUR
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-dark/55">
              Premium footwear crafted for those who define their own realm.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-dark/60 transition-colors hover:text-gold-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
              Follow Us
            </h3>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow DAUR on ${social.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-dark transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy-dark"
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-navy-dark">
              Exclusive Access
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-navy-dark/55">
              Sign up for early access to drops, events, and member-only
              releases.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="flex"
            >
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email address"
                className="min-w-0 flex-1 border border-gold/30 bg-white/30 px-4 py-3 text-sm text-navy-dark outline-none backdrop-blur-sm placeholder:text-navy-dark/35 focus:border-gold"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="gold-gradient flex w-12 shrink-0 items-center justify-center text-navy-dark transition-all hover:brightness-110"
              >
                {submitted ? (
                  <span className="text-xs font-semibold">
                    ✓
                  </span>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <p className="text-xs text-navy-dark/45">
            Copyright &copy; {new Date().getFullYear()} — DAUR Premium
          </p>

          <Link
            href="#"
            className="text-xs text-navy-dark/45 transition-colors hover:text-gold"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}