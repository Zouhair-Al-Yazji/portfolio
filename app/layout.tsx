import type { Metadata } from 'next';
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Providers from '@/components/providers';
import Header from '@/components/header';
import Footer from '@/components/footer';

const playfairDisplayHeading = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
});

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Zouhair Elyazji',
  description: 'Zouhair Elyazji Portfolio',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={cn(
          'flex min-h-screen flex-col antialiased',
          geistSans.variable,
          geistMono.variable,
          playfairDisplayHeading.variable,
        )}
      >
        <Providers>
          <Header />
          <main className='mx-auto mt-30 mb-24 w-full max-w-3xl grow px-6'>
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
