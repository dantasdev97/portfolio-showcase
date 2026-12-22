export const CONTACT_EMAIL = "daantasdev@gmail.com";
export const WHATSAPP_URL = "https://wa.me/351913821065";

/** Perfis sociais. Os que não têm `href` ficam escondidos. */
export const socialLinks = {
  instagram: "",
  linkedin: "",
  github: "https://github.com/dantasdev97",
};

export interface LeadPayload {
  origem: "contacto" | "orcamento";
  nome: string;
  email?: string;
  telefone?: string;
  plano_key?: string;
  addons_sel?: string[];
  mensagem?: string;
  /** Campo anti-spam, invisível para pessoas. */
  website?: string;
}

/** O servidor não conseguiu receber o pedido (não é um erro de preenchimento). */
export class DeliveryError extends Error {}

/** Envia um pedido. Lança um erro com mensagem apresentável se falhar. */
export async function sendLead(lead: LeadPayload): Promise<void> {
  let res: Response;
  try {
    res = await fetch("/api/orcamento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
  } catch {
    throw new DeliveryError("Sem ligação ao servidor");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    const message = data?.error ?? "Não foi possível enviar o pedido";
    throw res.status === 400 ? new Error(message) : new DeliveryError(message);
  }
}

/** Link de WhatsApp com a mensagem já escrita, para quando o envio falha. */
export function whatsappUrl(message?: string): string {
  return message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL;
}
