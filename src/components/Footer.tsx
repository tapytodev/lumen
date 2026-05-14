import Link from "next/link";
import { footerData } from "@/data/footer.data";
import { contactData } from "@/data/contact.data";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-background/60 mb-6">
              {footerData.tagline}
            </p>
            <h2 className="font-serif text-6xl md:text-8xl leading-[0.95] tracking-tight">
              {footerData.brand}
            </h2>
            <a
              href={contactData.whatsapp}
              target="_blank"
              rel="noopener"
              className="mt-10 inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-background border-b border-background/40 pb-1 hover:border-background transition-colors"
            >
              Randevu Al →
            </a>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-background/60 mb-6">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/90 hover:text-background transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-8 border-t border-background/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-background/60">{footerData.address}</p>
          <div className="flex items-center gap-6 text-xs text-background/60">
            <span>© {new Date().getFullYear()} {footerData.brand}</span>
            <span className="opacity-70">
              Powered by{" "}
              <a
                href="https://tapy.to"
                target="_blank"
                rel="noopener"
                className="underline-offset-2 hover:underline"
              >
                tapy.to
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
