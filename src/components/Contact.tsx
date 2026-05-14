"use client";

import { motion } from "framer-motion";
import { contactData } from "@/data/contact.data";

export default function Contact() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-6">
            İletişim
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight max-w-4xl"
          >
            Randevunuz için{" "}
            <span className="italic text-secondary">buradayız.</span>
          </motion.h1>
          <p className="mt-10 max-w-xl text-lg text-muted-foreground leading-relaxed">
            En hızlı yanıt için WhatsApp tercih edebilir, ya da bizi arayıp
            günümüzü planlayabilirsiniz.
          </p>
        </div>
      </section>

      {/* Big WhatsApp CTA */}
      <section className="pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <a
            href={contactData.whatsapp}
            target="_blank"
            rel="noopener"
            className="group block border-y border-border py-12 md:py-20 hover:bg-accent/40 transition-colors"
          >
            <div className="flex items-center justify-between gap-8 flex-wrap">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground mb-4">
                  WhatsApp
                </p>
                <h2 className="font-serif text-4xl md:text-6xl leading-tight tracking-tight">
                  Randevu için{" "}
                  <span className="italic text-secondary">yazın.</span>
                </h2>
              </div>
              <span className="font-serif text-3xl md:text-5xl group-hover:translate-x-2 transition-transform duration-500">
                →
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* Info grid */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 space-y-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                  Adres
                </p>
                <p className="font-serif text-2xl leading-snug">
                  {contactData.address}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    Telefon
                  </p>
                  <a
                    href={`tel:${contactData.phoneIntl}`}
                    className="font-serif text-xl hover:text-secondary transition-colors"
                  >
                    {contactData.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    E-posta
                  </p>
                  <a
                    href={`mailto:${contactData.email}`}
                    className="font-serif text-xl hover:text-secondary transition-colors break-all"
                  >
                    {contactData.email}
                  </a>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    Instagram
                  </p>
                  <a
                    href={contactData.instagram}
                    target="_blank"
                    rel="noopener"
                    className="font-serif text-xl hover:text-secondary transition-colors"
                  >
                    {contactData.instagramHandle}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-4">
                  Çalışma Saatleri
                </p>
                <ul className="space-y-3">
                  {contactData.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-baseline justify-between gap-4 border-b border-border pb-3"
                    >
                      <span className="text-base">{h.day}</span>
                      <span className="font-serif text-lg">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="aspect-[4/3] md:aspect-[5/6] w-full border border-border overflow-hidden">
                <iframe
                  src={contactData.mapEmbed}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lumen Beauty harita"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
