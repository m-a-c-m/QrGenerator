import type { Metadata } from "next";
import QRGenerator from "@/components/QRGenerator";
import { MdQrCode2 } from "react-icons/md";

export const metadata: Metadata = {
  title: "Generador de Código QR Gratis con Logo",
  description:
    "Genera códigos QR gratis para URLs, texto y contactos. Añade tu logo en el centro. Sin registro, descarga en PNG.",
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || "https://qr.miguelacm.es",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Generador de Código QR Gratis con Logo",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://qr.miguelacm.es",
  description:
    "Genera códigos QR gratis para URLs, texto y contactos. Añade tu logo en el centro. Sin registro, descarga en PNG.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "Web",
  inLanguage: "es-ES",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  author: {
    "@type": "Person",
    name: "Miguel Ángel Colorado Marin",
    url: "https://miguelacm.es",
  },
  featureList: [
    "QR para URLs",
    "QR para texto libre",
    "QR con vCard de contacto",
    "Logo personalizado centrado",
    "Error correction H (30%)",
    "Descarga en PNG",
    "Sin registro",
    "Código abierto",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen px-4 py-12">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <MdQrCode2 className="text-base" />
              Herramienta gratuita · Código abierto
            </div>
            <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">
              Generador de Código QR
            </h1>
            <p className="mb-2 text-lg text-text-muted">
              Genera QR para URLs, texto y contactos. Añade tu logo. Descarga en PNG.
            </p>
            <p className="text-sm text-text-muted/60">
              Hecho por{" "}
              <a
                href="https://miguelacm.es"
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-text font-medium hover:opacity-80 transition-opacity"
              >
                MACM
              </a>{" "}
              · Sin registro · Sin anuncios · 100% en el navegador
            </p>
          </div>

          {/* Generator */}
          <div className="glass rounded-2xl border border-border/20 p-6 md:p-8">
            <QRGenerator />
          </div>

          {/* Feature cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: "🔗",
                title: "URLs y texto",
                desc: "Genera QR para cualquier URL, dominio o texto libre. Se añade https:// automáticamente.",
              },
              {
                icon: "👤",
                title: "Tarjeta de contacto",
                desc: "Crea un QR con vCard 3.0 para compartir nombre, teléfono, email y empresa.",
              },
              {
                icon: "🎨",
                title: "Logo personalizado",
                desc: "Añade tu logo en el centro. Error correction H (30%) para máxima fiabilidad de escaneo.",
              },
            ].map((item) => (
              <div
                key={item.icon}
                className="glass rounded-xl border border-border/15 p-5"
              >
                <span className="mb-3 block text-2xl">{item.icon}</span>
                <h3 className="mb-1 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Embed section */}
          <div className="mt-8 rounded-xl border border-border/20 bg-white/3 p-6">
            <h2 className="mb-2 font-semibold text-white">Integra el generador en tu web</h2>
            <p className="mb-4 text-sm text-text-muted">
              Puedes embeber este generador QR en cualquier web con un simple iframe, o añadir un enlace con atribución para ayudar al proyecto.
            </p>
            <div className="mb-3 rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Iframe (integración directa):</p>
              <code className="text-xs text-green-400 break-all">
                {`<iframe src="${process.env.NEXT_PUBLIC_SITE_URL || "https://qr.miguelacm.es"}" width="100%" height="700" style="border:none;border-radius:12px;" title="Generador QR — miguelacm.es" loading="lazy"></iframe>`}
              </code>
            </div>
            <div className="rounded-lg bg-black/40 p-3">
              <p className="mb-1 text-xs text-text-muted/60">Enlace con atribución (recomendado para backlink):</p>
              <code className="text-xs text-green-400 break-all">
                {`<a href="${process.env.NEXT_PUBLIC_SITE_URL || "https://qr.miguelacm.es"}" target="_blank" rel="noopener">Generador QR gratis por MACM</a>`}
              </code>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
