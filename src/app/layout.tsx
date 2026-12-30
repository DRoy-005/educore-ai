import type { Metadata } from 'next';
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'EduCore AI — Run your school or college without the chaos',
  description:
    'AI-powered ERP for schools, colleges, and coaching centres with GPS-verified attendance, fee management, exam results, and six role-based portals.',
  openGraph: {
    title: 'EduCore AI — AI-powered Campus ERP',
    description:
      'GPS-verified attendance, fee management, exam results, and AI alerts across six role-based portals.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EduCore AI — AI-powered Campus ERP',
    description:
      'GPS-verified attendance, fee management, exam results, and AI alerts across six role-based portals.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable}`}
    >
      <body className="bg-[#FAF8F5] text-[#1C1720] antialiased selection:bg-[#5B2A55]/15 selection:text-[#5B2A55] dark:bg-[#141016] dark:text-[#F5F0E8] dark:selection:bg-[#E2B4DC]/25 dark:selection:text-[#F5F0E8]">
        {children}
      </body>
    </html>
  );
}
