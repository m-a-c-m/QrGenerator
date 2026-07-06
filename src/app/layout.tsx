import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://qr.miguelacm.es";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Generador de Código QR Gratis con Logo",
    template: "%s | QR Generator",
  },
  description:
    "Genera códigos QR gratis para URLs, texto y contactos. Añade tu logo en el centro. Sin registro, descarga en PNG. Herramienta web gratuita de código abierto.",
  keywords: [
    "generador QR gratis",
    "QR con logo",
    "crear codigo QR online",
    "QR code generator free",
    "QR code with logo",
    "generador codigo QR",
    "QR vCard contacto",
    "descargar QR PNG",
    "free QR generator",
    "open source QR",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Generador de Código QR Gratis con Logo",
    description:
      "Genera QR para URLs, texto y contactos. Añade tu logo. Sin registro, descarga PNG. Por MACM.",
    url: SITE_URL,
    siteName: "QR Generator — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Generador de Código QR Gratis con Logo",
    description: "Genera QR gratis con logo. Sin registro. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* rel=author: Google associates this content with miguelacm.es */}
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/qr-generator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
