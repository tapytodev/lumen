"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/about.data";

export default function About() {
  return (
    <>
      {/* Intro */}
      <section className="pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-2">
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                {aboutData.eyebrow}
              </p>
            </div>
            <div className="md:col-span-10">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
              >
                {aboutData.title}{" "}
                <span className="italic text-secondary">
                  {aboutData.titleAccent}
                </span>
              </motion.h1>
              <p className="mt-10 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground">
                {aboutData.lead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story + image */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 items-start">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="md:col-span-7 md:order-2"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={aboutData.image}
                  alt={aboutData.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <div className="md:col-span-5 md:order-1 md:pt-12 space-y-6">
              {aboutData.story.map((p, i) => (
                <p
                  key={i}
                  className="text-base md:text-lg leading-relaxed text-foreground/85"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32 bg-accent/40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-6">
                Felsefemiz
              </p>
              <h2 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight">
                Üç temel{" "}
                <span className="italic text-secondary">değer.</span>
              </h2>
            </div>
            <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
              {aboutData.philosophy.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className="bg-background p-8 md:p-10"
                >
                  <span className="font-serif text-3xl text-secondary">
                    0{i + 1}
                  </span>
                  <h3 className="font-serif text-2xl mt-6">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-foreground/40" />
              {aboutData.brandsEyebrow}
            </p>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
              {aboutData.brandsTitle}{" "}
              <span className="italic text-secondary">
                {aboutData.brandsTitleAccent}
              </span>
            </h2>
            <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              {aboutData.brandsDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border">
            {aboutData.brands.map((b) => (
              <div
                key={b.name}
                className="bg-background py-12 px-6 flex flex-col items-center justify-center text-center"
              >
                <span className="font-serif text-2xl md:text-3xl">
                  {b.name}
                </span>
                <span className="mt-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {b.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
