import projectsData from "./projects.json";

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  desc: string;
  fullDescription: string;
  challenges?: string;
  liveUrl?: string;
  gallery: { type: "image" | "video"; url: string; alt?: string; fallback?: string }[];
  technologies: { name: string; iconSrc: string }[];
  pagespeed?: { mobile: number | null; desktop: number | null };
  sslValid?: boolean;
}

// Fonte de dados gerida pelo app desktop (publica via commit/push neste JSON).
export const projects: Project[] = projectsData as Project[];

/** Projetos com versões otimizadas em /public/img e /public/og. Os restantes usam a imagem original. */
const OPTIMIZED = new Set(["kromacar", "barbearia-of-brothers", "mimiart"]);

export function projectImage(project: Project): { src: string; srcSet?: string } | null {
  if (OPTIMIZED.has(project.id)) {
    return {
      src: `/img/${project.id}-1280.webp`,
      srcSet: `/img/${project.id}-800.webp 800w, /img/${project.id}-1280.webp 1280w`,
    };
  }
  const image = project.gallery.find((g) => g.type === "image");
  return image ? { src: image.url } : null;
}

/** Título e descrição para o Google. Um projeto novo sem entrada usa os textos do JSON. */
const SEO: Record<string, { title: string; description: string }> = {
  kromacar: {
    title: "Site para stand de automóveis: Kromacar | Augusto Dantas",
    description: "Como fiz o site da Kromacar, em Leiria: catálogo de viaturas, simulador de financiamento, marcações de estética e um painel de gestão à medida.",
  },
  "barbearia-of-brothers": {
    title: "Site para barbearia: Barbearia Of Brothers | Augusto Dantas",
    description: "Como fiz o site da Barbearia Of Brothers, em Leiria: marcações online, SEO local e um painel de administração. Next.js e Supabase.",
  },
  mimiart: {
    title: "Loja online de artesanato para bebé: MimiArt | Augusto Dantas",
    description: "Como fiz a loja online da MimiArt: produtos artesanais para bebé, categorias, pesquisa e pagamento por cartão ou MB Way.",
  },
};

export function projectSeo(project: Project): { title: string; description: string; image?: string } {
  return {
    ...(SEO[project.id] ?? { title: `${project.title} | Augusto Dantas`, description: project.desc }),
    image: OPTIMIZED.has(project.id) ? `/og/${project.id}.jpg` : undefined,
  };
}

const TECH_LABELS: Record<string, string> = { framermotion: "Framer Motion" };
export const techLabel = (name: string) => TECH_LABELS[name] ?? name;
