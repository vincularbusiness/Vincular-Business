import type { Metadata, Viewport } from 'next';
import { SITIO } from '@/lib/sitio';
import './globals.css';

const descripcion =
  'El sistema para que tu comercio venda más: tienda online conectada al stock, Club de clientes con sellos, cashback y promociones, caja, stock y factura electrónica ARCA. Funciona sin internet. Entrá a la demo de tu rubro.';

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: 'Vincular Business · Sistema de gestión para tu negocio', template: '%s · Vincular Business' },
  description: descripcion,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg?v=2', apple: '/assets/icon-app-512.png?v=2' },
  openGraph: {
    type: 'website', locale: 'es_AR', siteName: 'Vincular Business', url: '/',
    title: 'Vincular Business · Tu negocio en orden, con todo en un solo sistema',
    description: descripcion,
    images: [{ url: '/assets/og-image.png?v=2', width: 1200, height: 630, alt: 'Vincular Business' }],
  },
  twitter: { card: 'summary_large_image', images: ['/assets/og-image.png?v=2'] },
};

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1,
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7f7f5' }, { media: '(prefers-color-scheme: dark)', color: '#0a0b0d' }],
};

// Aplica el tema guardado (o el del sistema) antes de pintar, para que no parpadee.
const temaInicial = `try{var t=localStorage.getItem('vb-tema');if(t!=='claro'&&t!=='oscuro'){t=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro'}document.documentElement.dataset.tema=t}catch(e){document.documentElement.dataset.tema='claro'}`;

const ld = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Vincular Business',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Windows, Android, iOS',
  description: descripcion,
  url: SITIO,
  publisher: { '@type': 'Organization', name: 'Vincular Business', url: SITIO, address: { '@type': 'PostalAddress', addressLocality: 'Salta', addressCountry: 'AR' } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaInicial }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
