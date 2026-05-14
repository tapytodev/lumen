"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { servicesData } from "@/data/services.data";

export default function Services() {
  return (
    <section id="hizmetler" className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-foreground/40" />
              {servicesData.eyebrow}
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
              {servicesData.title}{" "}
              <span className="italic text-secondary">
                {servicesData.titleAccent}
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
              {servicesData.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 md:gap-y-20">
          {servicesData.items.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-5">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-[10px] uppercase tracking-[0.25em] text-secondary">
                  {item.number}
                </span>
                <span className="flex-1 h-px bg-border" />
              </div>
              <h3 className="font-serif text-xl leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
