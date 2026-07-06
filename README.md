# ⬛ Generador de Código QR Gratis con Logo

**Free QR Code Generator with custom logo support.** Generate QR codes for URLs, text, and contact cards (vCard 3.0). Add your own logo in the center. Download as PNG. No sign-up, no ads, 100% client-side.

🌐 **Demo en vivo / Live demo:** [qr.miguelacm.es](https://qr.miguelacm.es)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **3 modos / 3 modes:** URL, Texto libre / Free text, Contacto vCard 3.0
- **Logo personalizado / Custom logo:** Centered logo with automatic white background
- **Error Correction H (30%):** Maximum reliability even with logo covering part of the QR
- **Descarga PNG / PNG download:** One-click export
- **Integración iframe / iframe embed:** Embed it on any website
- **Sin servidor / Zero server:** Everything runs in the browser (Canvas API + qrcode.js)
- **Open source:** MIT license, use it freely

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/qr-generator.git
cd qr-generator
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://qr.miguelacm.es
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://qr.miguelacm.es"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="Generador QR Gratis — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://qr.miguelacm.es" target="_blank" rel="noopener">
  Generador QR gratis por MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + SSG |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [qrcode](https://www.npmjs.com/package/qrcode) | 1.5 | QR generation |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
