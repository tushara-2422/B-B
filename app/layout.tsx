import type { Metadata } from 'next';
import { Figtree, Source_Serif_4 } from 'next/font/google';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './style.css';
import './pages.css';

const sans = Figtree({ subsets: ['latin'], variable: '--font-sans' });
const serif = Source_Serif_4({ subsets: ['latin'], axes: ['opsz'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Brick & Block Constructions',
  icons: '/images/favicon.png',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
