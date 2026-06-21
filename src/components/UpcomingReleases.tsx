"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { upcomingReleases } from "@/lib/data";
import Button from "./Button";

export default function UpcomingReleases() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = (index: number) => emblaApi?.scrollTo(index);

  return (
    <section className="bg-navy-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-2xl font-bold uppercase tracking-[0.25em] text-gold sm:text-3xl">
            Upcoming Releases
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-white/50">
            The next chapter in premium streetwear footwear. Limited quantities,
            unlimited ambition.
          </p>
        </motion.div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {upcomingReleases.map((product) => (
              <div
                key={product.id}
                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_45%] lg:flex-[0_0_30%]"
              >
                <article className="group relative overflow-hidden bg-navy">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 30vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

                    <span className="absolute left-4 top-4 border border-gold/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                      {product.tag}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-gold">{product.price}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          {upcomingReleases.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => scrollTo(index)}
              className={`h-0.5 transition-all duration-300 ${
                index === selectedIndex
                  ? "w-10 bg-gold"
                  : "w-6 bg-gold/30 hover:bg-gold/60"
              }`}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline">View All Releases</Button>
        </div>
      </div>
    </section>
  );
}
