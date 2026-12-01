import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jagrat Bisht — Full-Stack Developer',
  description: 'Portfolio of Jagrat Bisht, a full-stack developer building useful web products with React, Next.js, Node.js, Express, and MongoDB.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
