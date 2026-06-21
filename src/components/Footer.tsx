"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { footerLinks, socialLinks } from "@/lib/data";

function SocialIcon({ icon }: { icon: string }) {
  const paths: Record<string, React.ReactNode> = {
    facebook: (
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" />
    ),
    instagram: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    twitter: (
      <path d="M4 4l7.5 9.5L4.5 20h2.5l5.5-6.5L16.5 20H20l-7.8-10.2L19 4h-2.5l-5 5.9L7.5 4H4z" />
    ),
    youtube: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="3" />
        <path d="M10 9.5v5l5-2.5-5-2.5z" fill="currentColor" stroke="none" />
      </>
    ),
  };

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {paths[icon]}
    </svg>
  );
}

export default function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <footer className="border-t border-gold/20 bg-navy-dark">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-gold/70">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-gold/70">
              Follow Us
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold/70 transition-all hover:border-gold hover:text-gold"
                >
                  <SocialIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Exclusive Access
            </h3>
            <p className="mb-6 text-sm text-white/50">
              Sign up for early access to drops, events, and member-only releases.
            </p>
            <form onSubmit={handleNewsletter} className="flex">
              <input
                type="email"
                required
                placeholder="Email"
                className="flex-1 border border-gold/30 bg-navy px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-gold"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="gold-gradient flex w-12 items-center justify-center text-navy-dark transition-all hover:brightness-110"
              >
                {submitted ? (
                  <span className="text-xs">✓</span>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            Copyright &copy; {new Date().getFullYear()} — DAUR Premium
          </p>
          <Link href="#" className="text-xs text-white/40 transition-colors hover:text-gold">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
