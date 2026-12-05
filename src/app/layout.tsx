import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Great_Vibes } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-great-vibes',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://boda-barbara-jesus.vercel.app');

export const viewport: Viewport = {
  themeColor: '#586E26',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Bárbara & Jesús · Nuestra Boda (06 de Marzo)',
  description:
    'Como los grandes caminos que cruzan la Tierra Media, nuestros pasos se han unido en un solo sendero. Acompáñanos el 06 de Marzo en Finca Jardín de Acadi.',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteUrl,
    siteName: 'Boda Bárbara & Jesús',
    title: 'Bárbara & Jesús · ¡Nos casamos!',
    description:
      'Sábado 06 de Marzo a las 13:00 H en Finca Jardín de Acadi (Cubas de la Sagra, Madrid). Pulsa para abrir tu invitación y confirmar asistencia.',
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Bárbara & Jesús — 06 de Marzo · Finca Jardín de Acadi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bárbara & Jesús · ¡Nos casamos!',
    description:
      'Sábado 06 de Marzo · 13:00 H · Finca Jardín de Acadi, Madrid.',
    images: [`${siteUrl}/opengraph-image`],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${greatVibes.variable}`}>
      <body className="min-h-dvh bg-paper text-ink font-serif antialiased selection:bg-olive/20 selection:text-olive-dark">
        {children}
      </body>
    </html>
  );
}