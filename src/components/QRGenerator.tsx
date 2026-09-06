"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import QRCode from "qrcode";
import { FiDownload, FiCode, FiGithub } from "react-icons/fi";
import EmbedModal from "./EmbedModal";

type Tab = "url" | "text" | "contact";

interface ContactData {
  name: string;
  phone: string;
  email: string;
  company: string;
}

function buildVCard(contact: ContactData): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${contact.name}`,
    contact.company ? `ORG:${contact.company}` : "",
    contact.phone ? `TEL:${contact.phone}` : "",
    contact.email ? `EMAIL:${contact.email}` : "",
    "END:VCARD",
  ]
    .filter(Boolean)
    .join("\n");
}

export default function QRGenerator(_props: { locale?: string }) {
  const [tab, setTab] = useState<Tab>("url");
  const [urlValue, setUrlValue] = useState("");
  const [textValue, setTextValue] = useState("");
  const [contact, setContact] = useState<ContactData>({
    name: "",
    phone: "",
    email: "",
    company: "",
  });
  const [logo, setLogo] = useState<string | null>(null);
  const [embedOpen, setEmbedOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getQRData = useCallback((): string => {
    if (tab === "url") {
      const val = urlValue.trim();
      if (!val) return "";
      if (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("mailto:") || val.startsWith("tel:")) {
        return val;
      }
      return `https://${val}`;
    }
    if (tab === "text") return textValue.trim();
    if (tab === "contact") {
      if (!contact.name && !contact.phone && !contact.email && !contact.company) return "";
      return buildVCard(contact);
    }
    return "";
  }, [tab, urlValue, textValue, contact]);

  const generateQR = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const data = getQRData();
    if (!data) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    const size = 300;
    canvas.width = size;
    canvas.height = size;

    try {
      await QRCode.toCanvas(canvas, data, {
        width: size,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: "#0f0f0f",
          light: "#ffffff",
        },
      });

      if (logo) {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = new Image();
        img.onload = () => {
          const logoSize = size * 0.25;
          const logoX = (size - logoSize) / 2;
          const logoY = (size - logoSize) / 2;
          const padding = 6;
          const radius = 8;

          // White rounded background
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.moveTo(logoX - padding + radius, logoY - padding);
          ctx.lineTo(logoX - padding + logoSize + padding * 2 - radius, logoY - padding);
          ctx.quadraticCurveTo(logoX - padding + logoSize + padding * 2, logoY - padding, logoX - padding + logoSize + padding * 2, logoY - padding + radius);
          ctx.lineTo(logoX - padding + logoSize + padding * 2, logoY - padding + logoSize + padding * 2 - radius);
          ctx.quadraticCurveTo(logoX - padding + logoSize + padding * 2, logoY - padding + logoSize + padding * 2, logoX - padding + logoSize + padding * 2 - radius, logoY - padding + logoSize + padding * 2);
          ctx.lineTo(logoX - padding + radius, logoY - padding + logoSize + padding * 2);
          ctx.quadraticCurveTo(logoX - padding, logoY - padding + logoSize + padding * 2, logoX - padding, logoY - padding + logoSize + padding * 2 - radius);
          ctx.lineTo(logoX - padding, logoY - padding + radius);
          ctx.quadraticCurveTo(logoX - padding, logoY - padding, logoX - padding + radius, logoY - padding);
          ctx.closePath();
          ctx.fill();

          ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
        };
        img.src = logo;
      }
    } catch {
      // ignore invalid data
    }
  }, [getQRData, logo]);

  useEffect(() => {
    generateQR();
  }, [generateQR]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogo(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeLogo = () => {
    setLogo(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const downloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "url", label: "URL" },
    { id: "text", label: "Texto" },
    { id: "contact", label: "Contacto" },
  ];

  const hasData = getQRData().length > 0;

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left: Controls */}
        <div className="flex flex-col gap-6">
          {/* Tabs */}
          <div className="flex gap-1 rounded-xl bg-white/5 p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  tab === t.id
                    ? "bg-primary text-white shadow"
                    : "text-text-muted hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex flex-col gap-4">
            {tab === "url" && (
              <div>
                <label className="mb-2 block text-sm text-text-muted">
                  URL o dominio
                </label>
                <input
                  type="text"
                  placeholder="ejemplo.com o https://ejemplo.com"
                  value={urlValue}
                  onChange={(e) => setUrlValue(e.target.value)}
                  className="w-full rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
                <p className="mt-1.5 text-xs text-text-muted/60">
                  Se añade https:// automáticamente si no lo incluyes
                </p>
              </div>
            )}

            {tab === "text" && (
              <div>
                <label className="mb-2 block text-sm text-text-muted">
                  Texto libre
                </label>
                <textarea
                  placeholder="Escribe cualquier texto..."
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
            )}

            {tab === "contact" && (
              <div className="flex flex-col gap-3">
                <div>
                  <label className="mb-1.5 block text-sm text-text-muted">Nombre *</label>
                  <input
                    type="text"
                    placeholder="Juan García"
                    value={contact.name}
                    onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                    className="w-full rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-text-muted">Teléfono</label>
                  <input
                    type="tel"
                    placeholder="+34 600 000 000"
                    value={contact.phone}
                    onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
                    className="w-full rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-text-muted">Email</label>
                  <input
                    type="email"
                    placeholder="juan@empresa.com"
                    value={contact.email}
                    onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                    className="w-full rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-text-muted">Empresa</label>
                  <input
                    type="text"
                    placeholder="Mi Empresa SL"
                    value={contact.company}
                    onChange={(e) => setContact((c) => ({ ...c, company: e.target.value }))}
                    className="w-full rounded-xl border border-border/30 bg-white/5 px-4 py-3 text-sm text-white placeholder-text-muted/50 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Logo upload */}
          <div className="rounded-xl border border-border/20 bg-white/3 p-4">
            <p className="mb-3 text-sm font-medium text-white">Logo (opcional)</p>
            {logo ? (
              <div className="flex items-center gap-3">
                <img src={logo} alt="Logo preview" className="h-10 w-10 rounded-lg object-contain" />
                <span className="flex-1 text-sm text-text-muted truncate">Logo cargado</span>
                <button
                  onClick={removeLogo}
                  className="text-xs text-red-400 hover:text-red-300 transition-colors"
                >
                  Eliminar
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-border/40 px-4 py-5 transition-colors hover:border-primary/40 hover:bg-white/3">
                <span className="text-2xl text-text-muted">📷</span>
                <span className="text-xs text-text-muted">Haz clic para subir tu logo</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            )}
            <p className="mt-2 text-xs text-text-muted/50">
              PNG, JPG, SVG · Máx 25% del QR para fiabilidad de escaneo
            </p>
          </div>
        </div>

        {/* Right: QR Preview */}
        <div className="flex flex-col items-center gap-6">
          <div className="glass flex h-[320px] w-[320px] items-center justify-center rounded-2xl border border-border/20 p-4">
            {hasData ? (
              <canvas ref={canvasRef} className="rounded-lg" />
            ) : (
              <div className="flex flex-col items-center gap-3 text-center">
                <canvas ref={canvasRef} className="hidden" />
                <div className="text-5xl opacity-20">⬛</div>
                <p className="text-sm text-text-muted/60">
                  Introduce datos para<br />generar el QR
                </p>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex w-full flex-col gap-3">
            <button
              onClick={downloadPNG}
              disabled={!hasData}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white transition-all hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiDownload className="text-base" />
              Descargar PNG
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/m-a-c-m"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-border/30 px-4 py-2.5 text-sm text-text-muted transition-all hover:border-border/60 hover:text-white"
              >
                <FiGithub className="text-base" />
                GitHub
              </a>
              <button
                onClick={() => setEmbedOpen(true)}
                className="flex items-center justify-center gap-2 rounded-xl border border-border/30 px-4 py-2.5 text-sm text-text-muted transition-all hover:border-border/60 hover:text-white"
              >
                <FiCode className="text-base" />
                Embeder
              </button>
            </div>
          </div>
        </div>
      </div>

      <EmbedModal open={embedOpen} onClose={() => setEmbedOpen(false)} />
    </>
  );
}
