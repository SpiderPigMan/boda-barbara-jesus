import type { Metadata } from 'next';
import { Cormorant_Garamond, Great_Vibes } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bárbara & Jesús — 06 de Marzo',
  description:
    'Como los grandes caminos que cruzan la Tierra Media, nuestros pasos se han unido en un solo sendero. Acompáñanos en el inicio de esta gran aventura.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${greatVibes.variable}`}>
      <body className="bg-paper text-ink antialiased selection:bg-olive/20 selection:text-olive-dark">
        {children}
      </body>
    </html>
  );
}