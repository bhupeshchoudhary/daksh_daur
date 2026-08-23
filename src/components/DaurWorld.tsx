"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function DaurWorld() {
  return (
    <section
      id="daur-world"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      {/* Decorative lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      >
        <div className="absolute left-1/4 top-0 h-px w-1/2 bg-gold" />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gold/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&h=700&fit=crop"
              alt="DAUR community and culture"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />

            <div className="absolute inset-0 border border-gold/30" />

            <div className="absolute -bottom-3 -right-3 h-full w-full border border-gold/20" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">
              Culture & Community
            </p>

            <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-[0.2em] text-navy-dark sm:text-3xl">
              DAUR World
            </h2>

            <blockquote className="mb-8 border-l-2 border-gold pl-6">
              <p className="text-lg italic leading-relaxed text-navy-dark/80 lg:text-xl">
                &ldquo;We don&apos;t follow trends — we set the pace.
                Every step forward is a declaration of who you are.&rdquo;
              </p>

              <footer className="mt-4 text-sm text-gold-dark">
                — The DAUR Collective
              </footer>
            </blockquote>

            {/* <p className="mb-8 text-base leading-relaxed text-navy-dark/65">
              DAUR World is where street culture meets high fashion. From
              exclusive pop-ups in Tokyo to creative collaborations with
              emerging artists, we build experiences that extend far beyond
              the sole.
            </p> */}

            {/* <div className="grid grid-cols-3 gap-6 border-t border-gold/20 pt-8">
              <div>
                <p className="font-display text-2xl font-bold text-gold-dark">
                  40+
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-navy-dark/50">
                  Global Cities
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-bold text-gold-dark">
                  12K
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-navy-dark/50">
                  Community Members
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-bold text-gold-dark">
                  50
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-navy-dark/50">
                  Limited Drops
                </p>
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}