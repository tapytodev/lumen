"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { packagesData } from "@/data/packages.data";
import { contactData } from "@/data/contact.data";

export default function Packages() {
  return (
    <section className="py-24 md:py-36 bg-muted">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-20 max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-foreground/40" />
            {packagesData.eyebrow}
          </p>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
            {packagesData.title}
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            {packagesData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {packagesData.items.map((pkg, i) => (
            <motion.article
              key={pkg.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-background p-8 md:p-10 flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.22em] bg-background text-foreground px-3 py-1.5">
                  {pkg.tag}
                </span>
              </div>

              <h3 className="font-serif text-3xl leading-tight mb-2">
                {pkg.title}
              </h3>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
                {pkg.duration}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.includes.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-foreground/80 flex gap-3"
                  >
                    <span className="text-secondary mt-2 inline-block w-3 h-px bg-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex items-end justify-between pt-6 border-t border-border">
                <span className="font-serif text-2xl">{pkg.price}</span>
                <a
                  href={contactData.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="text-[11px] uppercase tracking-[0.22em] border-b border-foreground/40 pb-0.5 hover:border-foreground transition-colors"
                >
                  Randevu →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
