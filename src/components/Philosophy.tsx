"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { WireframeGlobe } from "./WireframeDecor";

const craftImages = [
  {
    src: "https://images.unsplash.com/photo-1603487744691-8a4050f9f3d8?w=400&h=500&fit=crop",
    alt: "Premium leather stitching detail",
    className: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1606107557195-0a29cbf1c12a?w=400&h=300&fit=crop",
    alt: "Sneaker sole craftsmanship",
    className: "col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop",
    alt: "Handcrafted sneaker upper",
    className: "col-span-1",
  },
];

export default function Philosophy() {
  return (
    <section id="our-story" className="relative py-24 lg:py-32">
      <div className="section-divider mx-auto mb-24 max-w-7xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold">
            Our Philosophy
          </p>

          <h2 className="mb-8 font-display text-2xl font-bold uppercase tracking-[0.2em] text-navy-dark sm:text-3xl">
            The DAUR Philosophy
          </h2>

          <p className="mb-6 text-base leading-relaxed text-navy-dark/75 lg:text-lg">
            At DAUR, we believe footwear is more than function — it is a
            statement of identity. Every pair is born from an obsession with
            craftsmanship, premium materials, and the pulse of global youth
            culture. We design for those who refuse to blend in.
          </p>

          <p className="mb-10 text-base leading-relaxed text-navy-dark/60">
            From hand-selected leathers to precision-engineered soles, each
            detail reflects our commitment to excellence. DAUR is not just a
            brand — it is a movement for the bold, the creative, and the
            unapologetically individual.
          </p>

          <Link
            href="#collections"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.15em] text-gold-dark transition-colors hover:text-gold"
          >
            Learn More
            <span aria-hidden="true">&rsaquo;</span>
          </Link>

          <div className="mt-12 hidden lg:block">
            <WireframeGlobe />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-3">
            {craftImages.map((img, i) => (
              <div
                key={img.src}
                className={`relative overflow-hidden ${img.className} ${
                  i === 0 ? "min-h-[320px]" : "min-h-[155px]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 300px"
                />

                <div className="absolute inset-0 bg-navy-dark/10" />
              </div>
            ))}
          </div>

          <div className="absolute -bottom-6 -left-6 lg:hidden">
            <WireframeGlobe />
          </div>
        </motion.div>
      </div>
    </section>
  );
}