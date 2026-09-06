export const SITE_URL = "https://miguelacm.es";

export const siteConfig = {
  url: SITE_URL,
  name: "Miguel Ángel Colorado Marin",
  shortName: "MACM",
  email: "miguelacm.es@gmail.com",
  github: "https://github.com/m-a-c-m",
  linkedin: "https://www.linkedin.com/in/macm/",
  location: {
    city: "Guadalajara",
    region: "Castilla-La Mancha",
    country: "ES",
  },
};

export const meta: Record<
  string,
  {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  }
> = {
  es: {
    title:
      "MACM — Desarrollador Full Stack & Ciberseguridad",
    description:
      "Desarrollador Full Stack y CTO de Securiyu, 18 años. Ganador del hackathon CiberGu 2026. Creador de UNEDRA SaaS y 43+ herramientas gratis para devs.",
    ogTitle:
      "MACM — Desarrollador Full Stack & Ciberseguridad",
    ogDescription:
      "Desarrollador Full Stack y CTO de Securiyu, 18 años. Ganador del hackathon CiberGu 2026 (1.er puesto categoría Senior, proyecto «RingReal»). Creador de UNEDRA SaaS y 43+ herramientas gratis.",
  },
  en: {
    title:
      "MACM — Full Stack Developer & Cybersecurity",
    description:
      "Full Stack Developer and CTO of Securiyu, age 18. Won CiberGu 2026 hackathon. Creator of UNEDRA SaaS and 43+ free browser tools for developers.",
    ogTitle:
      "MACM — Full Stack Developer & Cybersecurity",
    ogDescription:
      "Full Stack Developer and CTO of Securiyu, age 18. Won CiberGu 2026 hackathon (1st place Senior, project «RingReal»). Creator of UNEDRA SaaS and 43+ free tools.",
  },
};

export const keywords = [
  "Miguel Ángel Colorado Marin",
  "MACM",
  "miguelacm",
  "miguelacm.es",
  "Guadalajara",
  "Castilla-La Mancha",
  "España",
  "Spain",
  "Full Stack Developer",
  "Desarrollador Full Stack",
  "Cybersecurity Specialist",
  "Especialista en ciberseguridad",
  "Frontend Developer",
  "Backend Developer",
  "Web Developer",
  "Desarrollador web",
  "AI Integrator",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Git",
  "Vercel",
  "Linux",
  "OpenAI API",
  "n8n",
  "Pentesting",
  "Malware Analysis",
  "OWASP",
  "CTF",
  "Ciberseguridad",
  "INCIBE",
  "CiberGu",
  "CiberGu 2026",
  "Hackathon ciberseguridad Guadalajara",
  "CEEI Guadalajara",
  "EcoInnTech",
  "Al-Andalus Innovation Venture",
  "UNEDRA",
  "NaturCargo",
  "Portfolio",
];

export const toolsMeta: Record<
  string,
  Record<string, { title: string; description: string }>
> = {
  index: {
    es: {
      title: "Herramientas Gratis — MACM",
      description: "Herramientas web gratuitas de Miguel Ángel Colorado Marin. Sin anuncios, sin registro, código abierto.",
    },
    en: {
      title: "Free Tools — MACM",
      description: "Free web tools by Miguel Ángel Colorado Marin. No ads, no sign-up, open source.",
    },
  },
  qrGenerator: {
    es: {
      title: "Generador de Código QR Gratis con Logo — MACM",
      description: "Genera códigos QR gratis para URLs, texto y contacto. Añade tu logo en el centro. Sin registro, descarga en PNG.",
    },
    en: {
      title: "Free QR Code Generator with Logo — MACM",
      description: "Generate free QR codes for URLs, text and contacts. Add your logo in the center. No sign-up, download as PNG.",
    },
  },
};

export function buildCanonicalUrl(locale: string, path: string = ""): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const prefix = locale === "es" ? "" : `/${locale}`;
  return `${SITE_URL}${prefix}${cleanPath === "/" ? "" : cleanPath}`;
}
