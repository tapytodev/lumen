export const footerData = {
  brand: "Lumen Beauty",
  tagline: "Senin için, sana özel.",
  columns: [
    {
      title: "Site",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "0555 111 22 33", href: "tel:+905551112233" },
        { label: "info@lumenbeauty.com", href: "mailto:info@lumenbeauty.com" },
        { label: "@lumenbeauty", href: "https://instagram.com/lumenbeauty" },
      ],
    },
  ],
  address: "Nispetiye Caddesi No:34, Etiler / İstanbul",
} as const;
