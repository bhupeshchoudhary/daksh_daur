"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "./Button";
import WireframeDecor from "./WireframeDecor";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1552374196-c4e7f6d47604?w=1920&h=1080&fit=crop"
          alt="Urban streetwear lifestyle"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />
      </div>

      <WireframeDecor />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24 lg:px-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-gold/80">
              Premium Footwear
            </p>
            <h1 className="mb-6 font-display text-4xl font-bold uppercase leading-tight tracking-wide text-gold sm:text-5xl lg:text-6xl">
              Step Into
              <br />
              Your Realm
              <br />
              <span className="gold-text-gradient">DAUR.</span>
            </h1>
            <p className="mb-10 text-base leading-relaxed text-white/75 sm:text-lg">
              Unleash Your Potential. Defined by You.
            </p>
            <Button size="lg">Explore the First Drop</Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            className="relative mx-auto hidden w-full max-w-md lg:block"
          >
            <div className="relative aspect-[3/4] overflow-hidden border border-gold/40 shadow-2xl shadow-black/50">
              <Image
                src="https://images.unsplash.com/photo-1606107557195-0a29cbf1c12a?w=600&h=800&fit=crop"
                alt="DAUR signature high-top sneaker"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 400px"
              />
              <div className="absolute inset-0 border-4 border-gold/20" />
            </div>
            <div className="absolute -bottom-4 -right-4 h-full w-full border border-gold/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
