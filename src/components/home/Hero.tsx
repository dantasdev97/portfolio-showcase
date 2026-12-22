import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ProfileCard from "@/components/ProfileCard";
import { useQuote } from "@/components/quote/quote-context";
import { WHATSAPP_URL } from "@/lib/contact";

const HEADLINE = "Sites e lojas online que trazem clientes.".split(" ");

const Hero = () => {
  const { minPrice, openQuote } = useQuote();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="relative overflow-hidden md:min-h-[min(54rem,100svh)]">
      <div className="shell relative z-10 pt-5 md:flex md:min-h-[min(54rem,100svh)] md:flex-col md:justify-center md:pt-16">
        <ProfileCard className="rise mb-11 md:hidden" />
        <h1 className="display max-w-[11ch]" aria-label={HEADLINE.join(" ")}>
          {HEADLINE.map((word, i) => (
            <span key={i} aria-hidden="true">
              <span className="word">
                <span style={{ animationDelay: `${i * 55}ms` }}>{word}</span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <p className="lead rise mt-6 max-w-[34ch]" style={{ animationDelay: "280ms" }}>
          Sou o Augusto Dantas, web designer e programador em Leiria. Desenho, programo e ponho o seu negócio
          online, desde <span className="font-medium text-foreground">{minPrice} €</span>.
        </p>
        <div className="rise mt-7 flex flex-wrap gap-2.5" style={{ animationDelay: "360ms" }}>
          <button type="button" onClick={() => openQuote()} className="btn btn-primary hidden md:inline-flex">Pedir orçamento</button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <m.div
        style={reduced ? undefined : { y }}
        className="rise relative mt-2 [animation-delay:200ms] md:absolute md:inset-y-0 md:-right-[14vw] md:mt-0 lg:right-0 md:w-[68vw] md:max-w-[1100px]"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet="/img/mimiart-1280.webp" />
          <img
            src="/img/hero-mobile-780.webp"
            srcSet="/img/hero-mobile-480.webp 480w, /img/hero-mobile-780.webp 780w"
            sizes="100vw"
            width={780}
            height={1265}
            alt="Loja online MimiArt aberta num telemóvel"
            className="h-auto w-full [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_78%,transparent)] md:h-full md:object-cover md:object-[50%_60%] md:[mask-image:radial-gradient(ellipse_52%_62%_at_52%_52%,#000_45%,transparent_100%)]"
            {...{ fetchpriority: "high" }}
          />
        </picture>
      </m.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
