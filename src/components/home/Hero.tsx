import { useCallback, useRef } from "react";
import { MessageCircle } from "lucide-react";
import ProfileCard from "@/components/ProfileCard";
import { useQuote } from "@/components/quote/quote-context";
import { WHATSAPP_URL } from "@/lib/contact";
import { useScrollProgress } from "@/lib/scroll";

const HEADLINE = "Sites e lojas online que trazem clientes.".split(" ");

const Hero = () => {
  const { minPrice, openQuote } = useQuote();
  const ref = useRef<HTMLElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  // O telemóvel desce mais devagar do que a página (só existe no desktop).
  const drift = useCallback((p: number) => {
    if (phone.current) phone.current.style.transform = `translateY(${p * 90}px)`;
  }, []);
  useScrollProgress(ref, 0, drift);

  return (
    <section ref={ref} className="relative overflow-hidden md:min-h-[min(54rem,100svh)]">
      <div className="shell relative z-10 pt-5 md:flex md:min-h-[min(54rem,100svh)] md:flex-col md:justify-center md:pt-16">
        <ProfileCard priority className="mb-11 md:hidden" />
        <h1 className="display max-w-[13ch]" aria-label={HEADLINE.join(" ")}>
          {HEADLINE.map((word, i) => (
            <span key={i} aria-hidden="true">
              <span className="word">
                <span style={{ animationDelay: `${i * 55}ms` }}>{word}</span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className="lead settle mt-6 max-w-[36ch] md:max-w-[29ch] lg:max-w-[34ch]">
          Sou o Augusto Dantas, web designer e programador em Leiria. Desenho, programo e ponho o seu negócio
          online, desde <span className="font-medium text-foreground">{minPrice}{"\u00a0"}€</span>.
        </p>
        <div className="settle mt-7 flex flex-wrap gap-2.5">
          <button type="button" onClick={() => openQuote()} className="btn btn-primary hidden md:inline-flex">Pedir orçamento</button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <div
        ref={phone}
        className="rise absolute inset-y-0 -right-[14vw] hidden w-[68vw] max-w-[1100px] [animation-delay:200ms] md:block lg:right-0"
      >
        <picture>
          {/* Só existe no desktop: no telemóvel a imagem nem chega a ser descarregada. */}
          <source media="(min-width: 768px)" srcSet="/img/hero-desktop.webp" />
          <img
            src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
            alt="Loja online MimiArt aberta num telemóvel"
            className="h-full w-full object-cover object-[50%_60%] [mask-image:radial-gradient(ellipse_52%_62%_at_52%_52%,#000_45%,transparent_100%)]"
            {...{ fetchpriority: "high" }}
          />
        </picture>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 md:block bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
