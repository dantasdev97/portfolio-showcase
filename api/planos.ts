/**
 * Vercel Edge Function — GET /api/planos
 *
 * Lê src/data/planos.json diretamente do GitHub (sem cache de build).
 * Os preços ficam actualizados em ~3s após o app fazer git push,
 * sem precisar de esperar o Vercel terminar o redeploy.
 *
 * Se o GitHub não responder, devolve os preços da última publicação.
 */

import planosPublicados from "../src/data/planos.json";
import { readFile } from "./_github";

export const config = { runtime: "edge" };

async function planosAtuais(): Promise<unknown> {
  const res = await readFile("src/data/planos.json", "main");
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);
  const { content } = (await res.json()) as { content: string };
  // atob devolve bytes: sem esta conversão, os acentos chegavam trocados.
  const bytes = Uint8Array.from(atob(content.replace(/\n/g, "")), (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export default async function handler(): Promise<Response> {
  let planos: unknown = planosPublicados;
  try {
    planos = await planosAtuais();
  } catch (e) {
    console.error("Planos do GitHub indisponíveis, uso os da publicação:", e);
  }

  return new Response(JSON.stringify(planos), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      // Cache de 30s no CDN do Vercel; stale-while-revalidate serve cached enquanto actualiza
      "Cache-Control": "s-maxage=30, stale-while-revalidate=60",
    },
  });
}
