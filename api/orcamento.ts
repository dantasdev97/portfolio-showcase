/**
 * Vercel Edge Function — POST /api/orcamento
 *
 * Recebe os pedidos do formulário de contacto e do modal de orçamento.
 * Guarda-os na tabela privada `leads` (Supabase) e avisa por email (Resend).
 * Só responde sucesso se pelo menos um dos dois canais tiver recebido o pedido.
 *
 * Variáveis de ambiente no Vercel:
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY         — base de dados
 *   RESEND_API_KEY, LEAD_EMAIL_FROM, LEAD_EMAIL_TO  — aviso por email
 */

export const config = { runtime: "edge" };

interface Lead {
  origem: "contacto" | "orcamento";
  nome: string;
  email: string | null;
  telefone: string | null;
  plano_key: string | null;
  addons: string[];
  mensagem: string | null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/** Devolve o pedido validado ou uma mensagem de erro para mostrar ao visitante. */
function parseLead(body: Record<string, unknown>): Lead | string {
  const nome = text(body.nome);
  const email = text(body.email);
  const telefone = text(body.telefone);
  const mensagem = text(body.mensagem);
  const plano_key = text(body.plano_key);
  const origem = body.origem === "contacto" ? "contacto" : "orcamento";
  const addons = Array.isArray(body.addons_sel)
    ? body.addons_sel.filter((a): a is string => typeof a === "string" && a.length <= 60).slice(0, 10)
    : [];

  if (!nome || nome.length < 2 || nome.length > 80) return "Indique o seu nome";
  if (!email && !telefone) return "Indique um email ou telefone";
  if (email && (email.length > 254 || !EMAIL_RE.test(email))) return "Email inválido";
  if (telefone && !PHONE_RE.test(telefone)) return "Número de telefone inválido";
  if (mensagem && mensagem.length > 2000) return "Mensagem demasiado longa";
  if (origem === "contacto" && !mensagem) return "Escreva a sua mensagem";
  if (plano_key && plano_key.length > 40) return "Plano inválido";

  return { origem, nome, email, telefone, plano_key, addons, mensagem };
}

async function saveLead(lead: Lead): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;

  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(lead),
  });
  if (!res.ok) console.error("Supabase recusou o pedido:", res.status);
  return res.ok;
}

async function emailLead(lead: Lead): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_EMAIL_FROM;
  const to = process.env.LEAD_EMAIL_TO;
  if (!key || !from || !to) return false;

  const lines = [
    `Nome: ${lead.nome}`,
    `Email: ${lead.email ?? "—"}`,
    `Telefone: ${lead.telefone ?? "—"}`,
    `Plano: ${lead.plano_key ?? "—"}`,
    `Extras: ${lead.addons.join(", ") || "—"}`,
    "",
    lead.mensagem ?? "(sem mensagem)",
  ];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Novo pedido (${lead.origem}): ${lead.nome.replace(/\s+/g, " ")}`,
      text: lines.join("\n"),
      ...(lead.email ? { reply_to: lead.email } : {}),
    }),
  });
  if (!res.ok) console.error("Resend recusou o aviso:", res.status);
  return res.ok;
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") return json({ error: "Método não permitido" }, 405);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Pedido inválido" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Pedido inválido" }, 400);
  }

  // Campo invisível: só bots o preenchem. Finge sucesso e descarta.
  if (text((body as Record<string, unknown>).website)) return json({ ok: true }, 200);

  const lead = parseLead(body as Record<string, unknown>);
  if (typeof lead === "string") return json({ error: lead }, 400);

  const results = await Promise.allSettled([saveLead(lead), emailLead(lead)]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value);
  if (!delivered) {
    console.error("Pedido não entregue: verificar as variáveis do Supabase e do Resend");
    return json({ error: "Não foi possível enviar o pedido" }, 502);
  }
  return json({ ok: true }, 200);
}
