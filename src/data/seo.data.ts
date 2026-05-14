export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Lumen Beauty',
  title: 'Lumen Beauty — Etiler\'de Premium Güzellik Salonu',
  titleTemplate: '%s · Lumen Beauty',
  description:
    'Etiler\'de saç, makyaj, cilt ve bakım hizmetleri. Lumen Beauty\'de senin için, sana özel: zarif, sade ve premium bir güzellik deneyimi.',
  keywords: [
    'güzellik salonu etiler',
    'saç kuaförü istanbul',
    'gelin makyajı',
    'cilt bakımı etiler',
    'balyaj keratin',
    'manikür pedikür',
    'kaş tasarımı',
    'lumen beauty',
  ],
  siteUrl: 'https://lumenbeauty.tapy.dev',
  locale: 'tr_TR',
  author: 'Lumen Beauty',
  themeColor: '#1a1613',
  twitter: {
    card: 'summary_large_image',
  },
  organization: {
    name: 'Lumen Beauty',
    logo: '/icon',
    description: 'Etiler\'de premium güzellik salonu — saç, makyaj, cilt ve bakım.',
    sameAs: ['https://instagram.com/lumenbeauty'],
    contact: {
      email: 'info@lumenbeauty.com',
      telephone: '+905551112233',
      address: 'Nispetiye Caddesi No:34, Etiler / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
