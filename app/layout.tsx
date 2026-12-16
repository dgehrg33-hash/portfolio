import type { Metadata } from 'next';
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/components/I18nProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://abdulobriy.dev';

export const metadata: Metadata = {
  title: 'Abdulobriy Gofurov — Creative Developer & Digital Experiences',
  description:
    'Portfolio of Abdulobriy Gofurov, Creative Developer & Digital Experience Creator from Andijan, Uzbekistan. Beyond the Ordinary.',
  openGraph: {
    title: 'Abdulobriy Gofurov — Creative Developer & Digital Experiences',
    description:
      'Building digital experiences where creativity meets technology. Explore selected works, interactive WebGL worlds, and technology universe.',
    type: 'website',
    url: siteUrl,
    siteName: 'ABDULOBRIY',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdulobriy Gofurov — Creative Developer & Digital Experiences',
    description:
      'Creative Developer & Digital Experience Creator from Uzbekistan. Beyond the Ordinary.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdulobriy Gofurov',
    alternateName: 'Gofurov Abdulobriy Abdurashidovich',
    jobTitle: 'Creative Developer & Digital Experience Creator',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Andijan',
      addressCountry: 'UZ',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Meta IT School',
    },
    email: 'mailto:dgehrg33@gmail.com',
    sameAs: [
      'https://www.instagram.com/_abdu1boriy_12/',
      'https://t.me/A_B_D_U_L_B_O_R',
      'https://t.me/night_silent_w',
    ],
  };

  return (
    <html
      lang="uz"
      dir="ltr"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-[#07080b] text-[#e8ecf2] antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
