import { useRef, type PointerEvent, type ReactNode } from "react";
import { m, useInView } from "framer-motion";
import { Search, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Peça do mosaico com uma luz suave que segue o cursor (só com rato). */
const Tile = ({ children, className }: { children: ReactNode; className?: string }) => {
  const light = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !light.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    light.current.style.transform = `translate(${e.clientX - r.left - 220}px, ${e.clientY - r.top - 220}px)`;
  };
  return (
    <div onPointerMove={move} className={cn("panel group relative h-full overflow-hidden p-6 md:p-8", className)}>
      <div
        ref={light}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,hsl(145_60%_60%/0.10),transparent_65%)] opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </div>
  );
};

const TileText = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mt-auto pt-8">
    <h3 className="subtitle">{title}</h3>
    <p className="mt-2 text-muted-foreground">{children}</p>
  </div>
);

const Score = ({ value }: { value: number }) => {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  return (
    <div className="relative h-32 w-32">
      <svg ref={ref} viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" strokeWidth="6" className="stroke-secondary" />
        <m.circle
          cx="50" cy="50" r="45" fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-primary"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? value / 100 : 0 }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[2.5rem] font-semibold tracking-[-0.04em] tabular-nums">{value}</span>
    </div>
  );
};

const FLOW = ["Pedido no site", "n8n organiza", "IA prepara", "Você confirma"];

const Flow = () => (
  <ol className="grid grid-cols-2 gap-x-3 gap-y-3 md:grid-cols-4">
    {FLOW.map((label, i) => (
      <li key={label} className="rounded-2xl bg-secondary p-4 text-[0.9375rem] font-medium leading-snug">
        <span aria-hidden="true" className="mb-6 block h-0.5 overflow-hidden rounded-full bg-foreground/15">
          <span
            className="flow-pulse block h-full w-full bg-gradient-to-r from-transparent via-primary to-transparent"
            style={{ animationDelay: `${i * 0.45 - 3.6}s` }}
          />
        </span>
        {label}
      </li>
    ))}
  </ol>
);

const Strengths = () => {
  const measured = projects.find((p) => p.pagespeed?.mobile);

  return (
    <section className="shell pt-24 md:pt-36">
      <h2 className="title max-w-[16ch]">Bonito por fora, sólido por dentro.</h2>
      <div className="mt-9 grid gap-4 md:mt-14 md:grid-cols-6">
        {measured?.pagespeed?.mobile && (
          <Reveal className="md:col-span-3">
            <Tile>
              <Score value={measured.pagespeed.mobile} />
              <TileText title="Abre depressa">
                Pontuação PageSpeed da {measured.title} em telemóvel, de 0 a 100.
              </TileText>
            </Tile>
          </Reveal>
        )}
        <Reveal className="md:col-span-3" delay={0.06}>
          <Tile>
            <div className="flex items-center md:h-32">
              <div className="flex h-14 w-full items-center gap-3 rounded-full bg-secondary px-5">
                <Search size={20} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate text-lg">barbearia em leiria</span>
              </div>
            </div>
            <TileText title="Preparado para o Google">
              Títulos, dados estruturados e páginas pensadas para quem procura perto de si.
            </TileText>
          </Tile>
        </Reveal>
        <Reveal className="md:col-span-4">
          <Tile>
            <Flow />
            <TileText title="Trabalho repetido, automatizado">
              Ligo o site às ferramentas que já usa, com n8n e inteligência artificial. A decisão final fica consigo.
            </TileText>
          </Tile>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.06}>
          <Tile>
            <ShieldCheck size={56} strokeWidth={1.4} className="text-primary" aria-hidden="true" />
            <TileText title="Seguro e dentro do RGPD">
              Na Barbearia Of Brothers, a segurança passou de D para A+ no SecurityHeaders.
            </TileText>
          </Tile>
        </Reveal>
      </div>
    </section>
  );
};

export default Strengths;
