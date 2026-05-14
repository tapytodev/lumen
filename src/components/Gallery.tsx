"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryData } from "@/data/gallery.data";

const aspectMap: Record<string, string> = {
  tall: "aspect-[3/4] md:row-span-2",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

export default function Gallery() {
  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-foreground/40" />
              {galleryData.eyebrow}
            </p>
          </div>
          <div className="md:col-span-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
              {galleryData.title}{" "}
              <span className="italic text-secondary">
                {galleryData.titleAccent}
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
              {galleryData.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 md:auto-rows-[260px]">
          {galleryData.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.06 }}
              className={`relative overflow-hidden ${aspectMap[img.aspect] || "aspect-square"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-[1200ms]"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
