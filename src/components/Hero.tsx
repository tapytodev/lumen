"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroData } from "@/data/hero.data";

export default function Hero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
          {/* Left — type */}
          <div className="md:col-span-7 md:pb-8">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-8 flex items-center gap-3"
            >
              <span className="inline-block w-8 h-px bg-foreground/40" />
              {heroData.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif text-[14vw] md:text-[8.5vw] leading-[0.95] tracking-tight text-foreground"
            >
              {heroData.title}
              <br />
              <span className="italic text-secondary">
                {heroData.titleAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 max-w-md text-base md:text-[17px] leading-relaxed text-muted-foreground"
            >
              {heroData.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-10 flex flex-col sm:flex-row gap-6 sm:items-center"
            >
              <a
                href={heroData.cta.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background text-[11px] uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
              >
                {heroData.cta.label}
              </a>
              <a
                href={heroData.secondaryCta.href}
                className="inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-foreground border-b border-foreground/40 pb-1 w-fit hover:border-foreground transition-colors"
              >
                {heroData.secondaryCta.label} →
              </a>
            </motion.div>
          </div>

          {/* Right — full-height portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="md:col-span-5 relative h-[60vh] md:h-[78vh] w-full overflow-hidden"
          >
            <Image
              src={heroData.image}
              alt={heroData.imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
            />
            <div className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.22em] text-background/90 bg-foreground/30 backdrop-blur-sm px-3 py-1.5">
              No. 01 / Lumen
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 md:mt-28 border-y border-border py-5 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[scroll_40s_linear_infinite]">
          {[...heroData.marquee, ...heroData.marquee, ...heroData.marquee].map(
            (item, i) => (
              <span
                key={i}
                className="font-serif italic text-2xl md:text-3xl text-foreground/70"
              >
                {item} <span className="text-secondary not-italic">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }
      `}</style>
    </section>
  );
}
