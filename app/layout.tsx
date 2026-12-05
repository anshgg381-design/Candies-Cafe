import type { Metadata } from 'next';
import { Archivo, Instrument_Serif, Pacifico } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-pacifico',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Candies at Bandra Reclamation | Bohemian Cafe & Bakery, Mumbai',
  description:
    'Long-standing bohemian cafe with leafy terraces and eclectic interiors in Bandra Reclamation, Mumbai. Famous for sandwiches, mushroom quiche, macaroni salad, pastries, and colorful decorated cupcakes.',
  openGraph: {
    title: 'Candies at Bandra Reclamation | Bohemian Cafe & Bakery, Mumbai',
    description:
      'Long-standing bohemian cafe with leafy terraces and eclectic interiors in Bandra Reclamation, Mumbai. Open from 8:30 AM, ₹200–800 per person.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Candies at Bandra Reclamation | Bohemian Cafe & Bakery, Mumbai',
    description:
      'Long-standing bohemian cafe with leafy terraces and eclectic interiors in Bandra Reclamation, Mumbai.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${archivo.variable} ${pacifico.variable}`}
    >
      <body suppressHydrationWarning className="bg-[#F2F2F2] text-[#67242B] font-sans">
        {children}
      </body>
    </html>
  );
}
