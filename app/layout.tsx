import './globals.css';
import type { Metadata } from 'next';
import { Unbounded, Outfit, JetBrains_Mono } from 'next/font/google';

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  weight: ['400', '600', '700', '800', '900'],
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'NongkiStore - Premium Gaming Marketplace',
  description: 'The ultimate destination for virtual game items. Seeds, Pets, Gear, and Sheckles for your gaming adventures.',
  openGraph: {
    images: [{ url: 'https://images.unsplash.com/photo-1630695230041-8909e3204778?w=1200' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${unbounded.variable} ${outfit.variable} ${jetbrains.variable} bg-[#09090B] text-white antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
