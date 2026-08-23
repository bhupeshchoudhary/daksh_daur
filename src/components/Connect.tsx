"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function Connect() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="connect" className="py-24 lg:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">
              Get in Touch
            </p>

            <h2 className="mb-6 font-display text-2xl font-bold uppercase tracking-[0.2em] text-navy-dark sm:text-3xl">
              Connect
            </h2>

            <p className="mb-8 max-w-md text-base leading-relaxed text-navy-dark/65">
              Have questions about upcoming drops, collaborations, or
              wholesale? Our team is here to help you step into the DAUR
              experience.
            </p>

            <div className="space-y-4 text-sm text-navy-dark/70">
              <p>
                <span className="text-gold-dark">Email:</span>{" "}
                <a
                  href="mailto:daurpvtltd@gmail.com"
                  className="transition-colors hover:text-gold"
                >
                  daurpvtltd@gmail.com
                </a>
              </p>
{/* 
              <p>
                <span className="text-gold-dark">Youtube:</span>{" "}
                <a
                  href="mailto:press@daur.com"
                  className="transition-colors hover:text-gold"
                >
                  
                </a>
              </p> */}

              {/* <p>
                <span className="text-gold-dark">HQ:</span>{" "}
                New York · London · Tokyo
              </p> */}
            </div>
          </motion.div>

          {/* Right side - Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.15,
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs uppercase tracking-[0.15em] text-gold-dark"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full border border-gold/30 bg-white/30 px-4 py-3 text-sm text-navy-dark outline-none backdrop-blur-sm transition-colors placeholder:text-navy-dark/35 focus:border-gold"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs uppercase tracking-[0.15em] text-gold-dark"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  placeholder="daurpvtltd@gmail.com"
                  className="w-full border border-gold/30 bg-white/30 px-4 py-3 text-sm text-navy-dark outline-none backdrop-blur-sm transition-colors placeholder:text-navy-dark/35 focus:border-gold"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs uppercase tracking-[0.15em] text-gold-dark"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Tell us what's on your mind..."
                  className="w-full resize-none border border-gold/30 bg-white/30 px-4 py-3 text-sm text-navy-dark outline-none backdrop-blur-sm transition-colors placeholder:text-navy-dark/35 focus:border-gold"
                />
              </div>

              <Button type="submit" size="md">
                {submitted ? "Message Sent!" : "Send Message"}
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}