import { Link } from "react-router-dom";
import { openCookieSettings } from "@/lib/consent";
import { socialLinks } from "@/lib/contact";

const socials = [
  { label: "Instagram", href: socialLinks.instagram },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "GitHub", href: socialLinks.github },
].filter((s) => s.href);

const linkClass = "flex min-h-11 items-center hover:text-foreground";

const SiteFooter = () => (
  <footer className="shell pb-[calc(var(--bar-h)+2rem+env(safe-area-inset-bottom))] pt-10 text-sm text-muted-foreground md:pb-10">
    <div className="flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Augusto Dantas. Leiria, Portugal.</p>
      <div className="flex flex-wrap items-center gap-x-6">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{s.label}</a>
        ))}
        <Link to="/lojas-online" className={linkClass}>Lojas online</Link>
        <Link to="/quanto-custa-um-site" className={linkClass}>Quanto custa um site</Link>
        <Link to="/privacidade" className={linkClass}>Privacidade</Link>
        <Link to="/termos" className={linkClass}>Termos</Link>
        <button type="button" onClick={openCookieSettings} className={linkClass}>Cookies</button>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
