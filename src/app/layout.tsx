import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppWalletProvider from "../components/WalletProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saros DLMM Demo",
  description: "Advanced DLMM trading platform for Solana DeFi with portfolio analytics, social trading, and AI insights",
  keywords: "Solana, DeFi, DLMM, Liquidity, Trading, Portfolio, Analytics, AI",
  authors: [{ name: "Saros Finance" }],
  creator: "Saros Finance",
  publisher: "Saros Finance",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://saros-dlmm-demo.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Saros DLMM Demo",
    description: "Advanced DLMM trading platform for Solana DeFi",
    url: 'https://saros-dlmm-demo.vercel.app',
    siteName: 'Saros DLMM',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Saros DLMM Demo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Saros DLMM Demo",
    description: "Advanced DLMM trading platform for Solana DeFi",
    images: ['/twitter-image.png'],
  },
  manifest: '/manifest.json',
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'Saros DLMM',
    'application-name': 'Saros DLMM',
    'msapplication-TileColor': '#7c3aed',
    'msapplication-config': '/browserconfig.xml',
    'theme-color': '#7c3aed',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="theme-color" content="#7c3aed" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Saros DLMM" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppWalletProvider>
          {children}
        </AppWalletProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
