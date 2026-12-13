import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL('https://onlinehpi.visibleclinic.com/'),
  title: "OnlineHPI: Symptom History Intake for Your Visit",
  description: "A guided chat that collects your pain and symptom history and prepares a summary to bring to your clinic visit. No diagnosis, nothing stored.",
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: "OnlineHPI",
    title: "OnlineHPI: Symptom History Intake for Your Visit",
    description: "A guided chat that collects your pain and symptom history and prepares a summary to bring to your clinic visit. No diagnosis, nothing stored.",
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: "OnlineHPI guided symptom history chat" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "OnlineHPI: Symptom History Intake for Your Visit",
    description: "A guided chat that collects your pain and symptom history and prepares a summary to bring to your clinic visit. No diagnosis, nothing stored.",
    images: ['/og-image.png'],
  },
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "OnlineHPI",
  "url": "https://onlinehpi.visibleclinic.com/",
  "description": "A guided chat that collects your pain and symptom history and prepares a summary to bring to your clinic visit. No diagnosis, nothing stored.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "Any",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Visible Clinic",
    "url": "https://visibleclinic.com"
  },
  "image": "https://onlinehpi.visibleclinic.com/og-image.png"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
