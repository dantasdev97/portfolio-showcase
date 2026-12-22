import { useEffect, useLayoutEffect, type RefObject } from "react";

/** useLayoutEffect sem avisos quando a página é gerada no servidor. */
export const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Chama `draw` com o avanço do scroll sobre o elemento: 0 quando o topo chega
 * a `offset`, 1 quando o fundo lá chega. Só trabalha com o elemento no ecrã.
 */
export function useScrollProgress(ref: RefObject<HTMLElement>, offset: number, draw: (progress: number) => void): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      draw(Math.min(1, Math.max(0, (offset - top) / height)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      const action = entry.isIntersecting ? "addEventListener" : "removeEventListener";
      window[action]("scroll", schedule, { passive: true } as AddEventListenerOptions);
      window[action]("resize", schedule);
      if (entry.isIntersecting) schedule();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [ref, offset, draw]);
}

/**
 * Prepara uma entrada única: o que ainda está fora do ecrã recebe
 * data-reveal="wait" e passa a "in" quando aparece. O que já se vê não mexe,
 * e sem JavaScript o conteúdo fica sempre visível.
 */
export function useReveal(ref: RefObject<HTMLElement | SVGElement>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}
