import './globals.css';
import { BRAND_TEXT } from '@/components/Brand';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://safarmates.travel';
const TAGLINE = 'Ride beyond the horizon — curated motorbike & scenic bus expeditions.';
const DESCRIPTION =
  'सफ़रmates is a boutique adventure travel agency crafting motorbike expeditions, scenic bus journeys and once-in-a-lifetime road trips across the Himalayas, Vietnam, Iceland, Morocco and beyond.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_TEXT} — ${TAGLINE}`,
    template: `%s · ${BRAND_TEXT}`,
  },
  description: DESCRIPTION,
  applicationName: BRAND_TEXT,
  generator: 'Next.js',
  keywords: [
    'travel agency',
    'motorcycle tours',
    'bike expeditions',
    'road trips',
    'Ladakh tours',
    'Iceland ring road',
    'Vietnam motorbike',
    'Atlas Mountains',
    'adventure travel',
    'guided tours',
    'सफ़रmates',
    'safarmates',
  ],
  authors: [{ name: BRAND_TEXT }],
  creator: BRAND_TEXT,
  publisher: BRAND_TEXT,
  category: 'travel',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: BRAND_TEXT,
    title: `${BRAND_TEXT} — ${TAGLINE}`,
    description: DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: '/images/hero-poster.jpg',
        width: 1920,
        height: 1080,
        alt: 'Motorcyclist riding a scenic alpine road at sunset',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_TEXT} — ${TAGLINE}`,
    description: DESCRIPTION,
    images: ['/images/hero-poster.jpg'],
    creator: '@safarmates',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: '/images/logo.svg', type: 'image/svg+xml' }],
    shortcut: '/images/logo.svg',
    apple: '/images/logo.svg',
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport = {
  themeColor: '#0b0f14',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: BRAND_TEXT,
  alternateName: 'safarmates',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.svg`,
  image: `${SITE_URL}/images/hero-poster.jpg`,
  description: DESCRIPTION,
  sameAs: [
    'https://instagram.com/safarmates',
    'https://youtube.com/@safarmates',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@safarmates.travel',
    availableLanguage: ['English', 'Hindi'],
  },
  areaServed: ['IN', 'IS', 'VN', 'MA', 'Worldwide'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Signature expeditions',
    itemListElement: [
      { '@type': 'Offer', name: 'Ladakh High Passes', category: 'motorcycle tour' },
      { '@type': 'Offer', name: 'Coastal Vietnam', category: 'motorcycle tour' },
      { '@type': 'Offer', name: 'Iceland Ring Road', category: 'road trip' },
      { '@type': 'Offer', name: 'Atlas Mountains', category: 'motorcycle tour' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;700&family=Inter:wght@300;400;500;700&family=Tiro+Devanagari+Hindi:ital@0;1&family=Noto+Serif+Devanagari:wght@500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/images/hero-poster.jpg" />
        <link rel="preload" as="video" href="/videos/hero.mp4" type="video/mp4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
