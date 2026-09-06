"use client";

import { useState, useEffect } from "react";
import { FiX, FiCopy, FiCheck } from "react-icons/fi";
import { SITE_URL } from "@/lib/seo";

interface EmbedModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EmbedModal({ open, onClose }: EmbedModalProps) {
  const [copied, setCopied] = useState(false);

  const embedUrl = `${SITE_URL}/embed/qr-generator`;
  const snippet = `<iframe
  src="${embedUrl}"
  width="100%"
  height="600"
  style="border:none;border-radius:12px;"
  title="Generador QR — miguelacm.es"
  loading="lazy"
></iframe>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  // Close on Escape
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
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="glass relative z-10 w-full max-w-lg rounded-2xl border border-border/30 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Embeder en tu web</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-white/10 hover:text-white"
          >
            <FiX className="text-lg" />
          </button>
        </div>

        <p className="mb-4 text-sm text-text-muted">
          Copia el siguiente código HTML y pégalo en cualquier parte de tu web.
        </p>

        {/* Code snippet */}
        <div className="relative rounded-xl bg-black/40 p-4">
          <pre className="overflow-x-auto text-xs text-green-400 leading-relaxed">
            {snippet}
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
          El embed incluye créditos de miguelacm.es. Funciona en cualquier plataforma que soporte iframes.
        </p>
      </div>
    </div>
  );
}
