"use client";

import { useState, useEffect } from "react";
import { FiX, FiCopy, FiCheck } from "react-icons/fi";

interface EmbedModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EmbedModal({ open, onClose }: EmbedModalProps) {
  const [copied, setCopied] = useState(false);

  const siteUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://qr.miguelacm.es";

  const iframeSnippet = `<iframe
  src="${siteUrl}"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Generador QR Gratis — miguelacm.es"
  loading="lazy"
></iframe>`;

  const linkSnippet = `<a href="${siteUrl}" target="_blank" rel="noopener">
  Generador QR gratis por MACM
</a>`;

  const [activeTab, setActiveTab] = useState<"iframe" | "link">("iframe");

  const copy = async () => {
    const text = activeTab === "iframe" ? iframeSnippet : linkSnippet;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="glass relative z-10 w-full max-w-lg rounded-2xl border border-border/30 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Integrar en tu web</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-white/10 hover:text-white"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-4 flex gap-1 rounded-xl bg-white/5 p-1">
          <button
            onClick={() => setActiveTab("iframe")}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
              activeTab === "iframe"
                ? "bg-primary text-white"
                : "text-text-muted hover:text-white"
            }`}
          >
            Iframe
          </button>
          <button
            onClick={() => setActiveTab("link")}
            className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
              activeTab === "link"
                ? "bg-primary text-white"
                : "text-text-muted hover:text-white"
            }`}
          >
            Enlace (backlink)
          </button>
        </div>

        {activeTab === "link" && (
          <p className="mb-3 rounded-lg bg-primary/10 px-3 py-2 text-xs text-primary/90">
            💡 El enlace genera un backlink real que mejora el SEO del proyecto. Recomendado si puedes añadir HTML a tu web.
          </p>
        )}

        <div className="relative rounded-xl bg-black/40 p-4">
          <pre className="overflow-x-auto text-xs text-green-400 leading-relaxed whitespace-pre-wrap break-all">
            {activeTab === "iframe" ? iframeSnippet : linkSnippet}
          </pre>
          <button
            onClick={copy}
            className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
              copied
                ? "bg-green-500/20 text-green-400"
                : "bg-white/10 text-text-muted hover:bg-white/20 hover:text-white"
            }`}
          >
            {copied ? (
              <>
                <FiCheck className="text-sm" />
                ¡Copiado!
              </>
            ) : (
              <>
                <FiCopy className="text-sm" />
                Copiar
              </>
            )}
          </button>
        </div>

        <p className="mt-3 text-xs text-text-muted/60">
          {activeTab === "iframe"
            ? "El iframe incluye el generador completo. El footer muestra los créditos de miguelacm.es."
            : "El enlace te da atribución directa y genera un backlink dofollow al generador."}
        </p>
      </div>
    </div>
  );
}
