import { flushSync } from "react-dom";
import type { MouseEvent } from "react";
import type { NavigateFunction } from "react-router-dom";

/** Curva de saída usada em toda a página (igual a --ease-out no CSS). */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/**
 * Abre um projeto fazendo a imagem do cartão crescer até à página.
 * Sem suporte do navegador, ou com movimento reduzido, segue como link normal.
 */
export function openWithTransition(
  event: MouseEvent<HTMLAnchorElement>,
  navigate: NavigateFunction,
  to: string
): void {
  const doc = document as ViewTransitionDocument;
  const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (modified || reduced || !doc.startViewTransition) return;

  event.preventDefault();
  const media = event.currentTarget.querySelector<HTMLElement>("[data-media]");
  if (media) media.style.setProperty("view-transition-name", "project-media");
  doc.startViewTransition(() => flushSync(() => navigate(to)));
}
