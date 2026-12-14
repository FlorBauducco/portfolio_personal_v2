export interface Project {
  id: string;
  title: string;
  year: string;
  tech: string[];
  image: string;
  accent: "violet" | "blue" | "cyan" | "rose";
  // Full-width card. Set to false when another project is added
  featured?: boolean;
  // Shows the "Live" badge on the card
  inProduction?: boolean;
  // Shows the "Training" badge on the card
  training?: boolean;
  liveUrl?: string;
  codeUrl?: string;
}

export const projects: Project[] = [
  {
    id: "altivia-tattoo",
    title: "Altivia Tattoo",
    year: "2026",
    tech: [
      "React",
      "TypeScript",
      "Tailwind",
      "Resend",
      "Cloudflare",
      "Cloudinary",
    ],
    image: "/projects/altivia-tattoo.webp",
    accent: "violet",
    featured: true,
    inProduction: true,
    liveUrl: "https://altiviatattoo.es/",
  },
  {
    id: "visitas-virtuales",
    title: "Visitas Virtuales",
    year: "2026",
    tech: ["React", "TypeScript", "Docker", "Unity", "C#"],
    image: "/projects/visitas-virtuales.webp",
    accent: "blue",
    codeUrl: "https://github.com/jaimemoya-bit/VisitasVirtualesZaitec",
  },
  {
    id: "pacientes-veterinaria",
    title: "Pacientes Veterinaria",
    year: "2026",
    tech: ["React", "TypeScript", "Zustand", "React Hook Form", "Tailwind"],
    image: "/projects/pacientes-veterinaria.webp",
    accent: "cyan",
    training: true,
    liveUrl: "https://pacientes-veterinaria-five.vercel.app/",
    codeUrl: "https://github.com/FlorBauducco/pacientes-veterinaria",
  },
  {
    id: "control-gastos",
    title: "Control de Gastos",
    year: "2026",
    tech: [
      "React",
      "TypeScript",
      "Context API",
      "useReducer",
      "Headless UI",
      "Tailwind",
    ],
    image: "/projects/control-gastos.webp",
    accent: "rose",
    training: true,
    liveUrl: "https://control-gastos-ten-khaki.vercel.app/",
    codeUrl: "https://github.com/FlorBauducco/control-gastos",
  },
  {
    id: "guitarla",
    title: "GuitarLA",
    year: "2026",
    tech: ["React", "TypeScript", "useReducer"],
    image: "/projects/guitarla.webp",
    accent: "violet",
    training: true,
    liveUrl: "https://guitarla-ts-eight.vercel.app/",
    codeUrl: "https://github.com/FlorBauducco/guitarla-ts",
  },
];
