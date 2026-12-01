import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const siteUrl = 'https://jagratme.xyz';
const portraitUrl = `${siteUrl}/jagrat-bisht.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Jagrat Bisht – Computer Science Student | Portfolio',
  description:
    'Portfolio of Jagrat Bisht, a B.Tech Computer Science student learning and building projects across web development, AI, cloud, and more.',
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/`,
    title: 'Jagrat Bisht – Computer Science Student',
    description:
      'Portfolio of Jagrat Bisht, a Computer Science student learning and building projects across web, AI, and cloud.',
    images: [
      {
        url: portraitUrl,
        width: 1254,
        height: 1254,
        alt: 'Jagrat Bisht, Computer Science student',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jagrat Bisht – Computer Science Student',
    description:
      'Computer Science student learning and building across web, AI, and cloud.',
    images: [portraitUrl],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jagrat Bisht',
  url: `${siteUrl}/`,
  image: portraitUrl,
  description:
    'B.Tech Computer Science student learning and building projects across web development, AI, and cloud.',
  alumniOf: 'ABES Engineering College',
  sameAs: [
    'https://www.linkedin.com/in/jagrat-bisht-253772416/',
    'https://github.com/Jagrat567',
    'https://builder.aws.com/community/@jagrat555',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
