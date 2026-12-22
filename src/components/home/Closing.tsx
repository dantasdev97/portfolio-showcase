import { Mail, MessageCircle } from "lucide-react";
import { useQuote } from "@/components/quote/quote-context";
import Reveal from "@/components/Reveal";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/contact";

const Closing = () => {
  const { openQuote } = useQuote();
  return (
    <section id="contacto" className="shell pt-24 md:pt-36">
      <Reveal>
        <div className="rounded-[1.75rem] bg-primary px-6 py-12 text-primary-foreground md:rounded-[2.25rem] md:px-14 md:py-20">
          <h2 className="display max-w-[10ch]">Vamos pôr isto no ar?</h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-snug">Conte-me o que tem em mente. O orçamento é sem compromisso.</p>
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={() => openQuote()} className="btn bg-primary-foreground text-foreground focus-visible:outline-primary-foreground">
              Pedir orçamento
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn bg-primary-foreground/10 focus-visible:outline-primary-foreground">
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn bg-primary-foreground/10 focus-visible:outline-primary-foreground">
              <Mail size={18} aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Closing;
