"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import WireframeDecor from "./WireframeDecor";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {/* =========================================================
          SOFT BACKGROUND LIGHT
          ========================================================= */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {/* Soft white glow */}
        <div className="absolute left-[5%] top-[18%] h-72 w-72 rounded-full bg-white/35 blur-3xl" />

        {/* Warm peach glow */}
        <div className="absolute bottom-[-120px] right-[-80px] h-[550px] w-[550px] rounded-full bg-[#e6c19e]/25 blur-3xl" />

        {/* Center glow */}
        <div className="absolute left-[45%] top-[35%] h-80 w-80 rounded-full bg-white/20 blur-3xl" />
      </div>

      {/* =========================================================
          DECORATIVE WIREFRAME
          ========================================================= */}
      <WireframeDecor />

      {/* =========================================================
          HERO CONTENT
          ========================================================= */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-16 pt-36 sm:pt-40 lg:px-10 lg:pb-20 lg:pt-36">

        <div className="grid w-full items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* =====================================================
              LEFT SIDE — TEXT
              ===================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="relative z-20 max-w-xl"
          >
            {/* Small heading */}
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-dark">
              Premium Footwear
            </p>

            {/* Main heading */}
            <h1 className="mb-7 font-display text-4xl font-bold uppercase leading-[1.03] tracking-wide text-navy-dark sm:text-5xl lg:text-6xl xl:text-7xl">
              DAUR
              <br />
              WRITE YOUR
              <br />

              <span className="gold-text-gradient">
                ERA
              </span>
            </h1>

            {/* Description */}
            <p className="mb-10 max-w-md text-base leading-relaxed text-navy-dark/70 sm:text-lg">
              Unleash Your Potential. Defined by You.
            </p>

            {/* CTA */}
            <Button size="lg">
              Explore the First Drop
            </Button>
          </motion.div>

          {/* =====================================================
              RIGHT SIDE — VIDEO
              ===================================================== */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: "easeOut",
            }}
            className="relative z-10 w-full"
          >

            {/* =================================================
                DECORATIVE BACK FRAME
                ================================================= */}
            <div
              className="pointer-events-none absolute -bottom-5 -right-5 h-full w-full border border-gold/30"
              aria-hidden="true"
            />

            {/* =================================================
                VIDEO FRAME

                IMPORTANT:
                No aspect-video.
                No object-contain.
                No object-cover.

                The video determines its own height.
                This eliminates the side gaps.
                ================================================= */}
            <div className="relative w-full overflow-hidden border border-gold/50 bg-transparent shadow-2xl shadow-navy-dark/15">

              <video
                className="block h-auto w-full"
                src="/shoesvideo.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

              {/* =================================================
                  SUBTLE VIDEO OVERLAY
                  ================================================= */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-dark/20 via-transparent to-white/5"
                aria-hidden="true"
              />

              {/* =================================================
                  INNER GOLD FRAME
                  ================================================= */}
              <div
                className="pointer-events-none absolute inset-0 border-4 border-gold/15"
                aria-hidden="true"
              />

              {/* =================================================
                  VIDEO LABEL
                  ================================================= */}
              <div className="absolute bottom-5 left-5 border border-white/30 bg-navy-dark/30 px-4 py-2 backdrop-blur-md">
                <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-white">
                  DAUR / First Drop
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* =========================================================
          SMALL DECORATIVE STAR
          ========================================================= */}
      <div
        className="pointer-events-none absolute bottom-16 right-10 z-10 hidden text-3xl text-white/70 lg:block"
        aria-hidden="true"
      >
        
      </div>
    </section>
  );
}