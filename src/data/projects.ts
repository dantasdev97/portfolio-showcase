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

/** Projetos com versões otimizadas em /public/img. Os restantes usam a imagem original. */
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

const TECH_LABELS: Record<string, string> = { framermotion: "Framer Motion" };
export const techLabel = (name: string) => TECH_LABELS[name] ?? name;
