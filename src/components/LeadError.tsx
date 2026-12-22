import { CONTACT_EMAIL, whatsappUrl } from "@/lib/contact";

/** Erro de envio com alternativas, para o pedido nunca se perder. */
const LeadError = ({ message, draft }: { message: string; draft?: string }) => (
  <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
    <p className="font-medium">{message}.</p>
    <p className="mt-1 text-muted-foreground">
      Pode tentar novamente ou falar comigo por{" "}
      <a href={whatsappUrl(draft)} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">
        WhatsApp
      </a>{" "}
      ou{" "}
      <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary underline">
        email
      </a>
      .
    </p>
  </div>
);

export default LeadError;
