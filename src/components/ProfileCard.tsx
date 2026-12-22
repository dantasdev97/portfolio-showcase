import { ClipboardList, Github, Instagram, Linkedin } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { useQuote } from "@/components/quote/quote-context";
import { socialLinks } from "@/lib/contact";
import { cn } from "@/lib/utils";

const SOCIALS = [
  { icon: Instagram, href: socialLinks.instagram, label: "Instagram" },
  { icon: Linkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: Github, href: socialLinks.github, label: "GitHub" },
];

const iconClass = "flex h-11 w-11 items-center justify-center rounded-lg bg-[hsl(156_13%_14%)] text-foreground";

/** Cartão de perfil original: faixa com partículas, foto, redes e orçamento. */
const ProfileCard = ({ className, priority = false }: { className?: string; priority?: boolean }) => {
  const { openQuote } = useQuote();
  return (
    <div className={cn("profile-card overflow-hidden", className)}>
      <div className="relative h-[160px] overflow-hidden">
        <img src={heroBg} alt="" {...(priority && { fetchpriority: "high" })} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[hsl(156_16%_9%/0.9)]" />
      </div>

      <div className="relative z-10 -mt-14 flex flex-col items-center px-6 pb-6">
        <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-[3px] border-primary bg-secondary">
          <img src="/img/perfil-288.webp" alt="Augusto Dantas" width={96} height={96} className="h-full w-full object-cover" />
        </div>

        <p className="font-card text-xl font-semibold">Augusto Dantas</p>
        <p className="mt-1 text-sm">
          <span className="font-medium text-primary">Web Designer</span>
          <span className="text-muted-foreground"> &amp; </span>
          <span className="font-medium">Full Stack</span>
        </p>

        <div className="mt-5 flex gap-3">
          {SOCIALS.map(({ icon: Icon, href, label }) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cn(iconClass, "press hover:bg-primary/15")}>
                <Icon size={18} aria-hidden="true" />
              </a>
            ) : (
              // Sem endereço ainda: só o desenho, para não haver um link morto.
              <span key={label} aria-hidden="true" className={iconClass}>
                <Icon size={18} />
              </span>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => openQuote()}
          className="press mt-5 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
        >
          <ClipboardList size={16} aria-hidden="true" />
          Faça um Orçamento
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
