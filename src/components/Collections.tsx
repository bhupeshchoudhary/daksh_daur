"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { collections } from "@/lib/data";

export default function Collections() {
  return (
    <section id="collections" className="bg-navy py-24 lg:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold/70">
              Curated Lines
            </p>
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.2em] text-gold sm:text-3xl">
              Collections
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/50">
            Four distinct worlds of design, united by uncompromising quality and
            street-level authenticity.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-gold">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-white/60">{item.subtitle}</p>
                <span className="mt-4 inline-block text-[10px] font-medium uppercase tracking-[0.2em] text-gold/0 transition-all duration-300 group-hover:text-gold/80">
                  Explore &rarr;
                </span>
              </div>

              <div className="absolute inset-0 border border-gold/0 transition-colors duration-300 group-hover:border-gold/30" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
