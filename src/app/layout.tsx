import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Script from 'next/script';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AppsGrid - Your Source for iOS & Android Apps',
    template: '%s | AppsGrid',
  },
  description: 'Discover and download the best modded and tweaked apps for iOS and Android. Get access to unlimited features, coins, and more.',
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: `var lck = false;` }} />
        <script type="text/javascript" src="https://epctrk.com/script_include.php?id=888063" />
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: `if(!lck){top.location = 'https://epctrk.com/help/ablk.php?lkt=1'; }` }} />
        <noscript>
          <meta http-equiv="refresh" content="0;url=https://epctrk.com/help/enable_javascript.php?lkt=1" />
        </noscript>
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
