"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const collectionItems = [
  {
    id: 1,
    image: "/first.jpeg",
    alt: "DAUR First Collection",
  },
  {
    id: 2,
    image: "/second.jpeg",
    alt: "DAUR Second Collection",
  },
  {
    id: 3,
    image: "/third.jpeg",
    alt: "DAUR Third Collection",
  },
  {
    id: 4,
    image: "/fourth.jpeg",
    alt: "DAUR Fourth Collection",
  },
  {
    id: 5,
    image: "/fifth.jpeg",
    alt: "DAUR Fifth Collection",
  },
  {
    id: 6,
    image: "/sixth.jpeg",
    alt: "DAUR Sixth Collection",
  },
  {
    id: 7,
    image: "/seven.jpeg",
    alt: "DAUR Seventh Collection",
  },
  {
    id: 8,
    image: "/eighth.jpeg",
    alt: "DAUR Eighth Collection",
  },
  {
    id: 9,
    image: "/eleven.jpeg",
    alt: "DAUR Ninth Collection",
  },
  {
    id: 10,
    image: "/twelve.jpeg",
    alt: "DAUR Tenth Collection",
  },
  {
    id: 11,
    image: "/thirteen.jpeg",
    alt: "DAUR Eleventh Collection",
  },
  {
    id: 12,
    image: "/fourteen.jpeg",
    alt: "DAUR Twelfth Collection",
  },
];

export default function Collections() {
  return (
    <section
      id="collections"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end lg:mb-16"
        >
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">
              Curated Lines
            </p>

            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.2em] text-navy-dark sm:text-3xl">
              Collections
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-navy-dark/60">
            Four distinct worlds of design, united by uncompromising quality
            and street-level authenticity.
          </p>
        </motion.div>

        {/* 12 Collection Images */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collectionItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-50px",
              }}
              transition={{
                duration: 0.5,
                delay: (index % 4) * 0.08,
              }}
              className="group relative overflow-hidden border border-gold/20 bg-[#f8f3e8] shadow-lg shadow-navy-dark/10"
            >
              {/* Image */}
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#f8f3e8]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-contain object-center p-3 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Upcoming Label */}
              <div className="m-0 flex h-12 items-center justify-center border-t border-gold/20 p-0">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-navy-dark transition-colors duration-300 group-hover:text-gold-dark">
                  Upcoming
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}