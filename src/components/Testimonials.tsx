"use client";

import { motion } from "framer-motion";
import { testimonialsData } from "@/data/testimonials.data";

export default function Testimonials() {
  return (
    <section className="py-24 md:py-36 bg-accent/30">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-foreground/40" />
            {testimonialsData.eyebrow}
          </p>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
            {testimonialsData.title}{" "}
            <span className="italic text-secondary">
              {testimonialsData.titleAccent}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
          {testimonialsData.items.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1 }}
              className="border-t border-border pt-8"
            >
              <span className="font-serif text-4xl text-secondary leading-none">
                "
              </span>
              <blockquote className="font-serif text-xl md:text-2xl leading-snug text-foreground mt-2">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                <span className="text-foreground">{t.name}</span>
                <span className="w-6 h-px bg-border" />
                <span>{t.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
