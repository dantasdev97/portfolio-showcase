import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Check, Loader2, MessageCircle } from "lucide-react";
import LeadError from "@/components/LeadError";
import { CONTACT_EMAIL, DeliveryError, sendLead, whatsappUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";
import type { Plano } from "@/data/planos";
import type { QuoteSelection } from "./quote-context";

const schema = z
  .object({
    nome: z.string().trim().min(2, "Indique o seu nome").max(80, "Nome demasiado longo"),
    email: z.string().trim().email("Email inválido").or(z.literal("")),
    telefone: z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/, "Número inválido").or(z.literal("")),
    website: z.string(),
  })
  .refine((d) => d.email || d.telefone, { message: "Indique um email ou telefone", path: ["email"] });

type Contact = z.infer<typeof schema>;

interface Props {
  planos: Plano[];
  selection: QuoteSelection;
  onDone: () => void;
}

const STEPS = ["O que precisa?", "Conte-me um pouco mais", "Como falo consigo?"];
const inputClass =
  "w-full rounded-2xl border border-input bg-background px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary aria-[invalid=true]:border-destructive";

const QuoteForm = ({ planos, selection, onDone }: Props) => {
  // Quem já escolheu o plano na página não o escolhe outra vez.
  const [step, setStep] = useState(selection.planoKey ? 1 : 0);
  const [planoKey, setPlanoKey] = useState(selection.planoKey ?? "");
  const [addons, setAddons] = useState<string[]>(selection.addons ?? []);
  const [mensagem, setMensagem] = useState("");
  const [failed, setFailed] = useState("");
  const [sent, setSent] = useState(false);
  // Pedido por escrito, para seguir por WhatsApp ou email se o servidor falhar.
  const [handoff, setHandoff] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Contact>({
    resolver: zodResolver(schema),
    defaultValues: { nome: "", email: "", telefone: "", website: "" },
  });

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, sent, handoff]);

  const plano = planos.find((p) => p.key === planoKey);

  const choosePlano = (key: string) => {
    if (key !== planoKey) setAddons([]);
    setPlanoKey(key);
    setStep(1);
  };

  const submit = async (data: Contact) => {
    setFailed("");
    try {
      await sendLead({
        origem: "orcamento",
        nome: data.nome,
        email: data.email || undefined,
        telefone: data.telefone || undefined,
        plano_key: planoKey || undefined,
        addons_sel: addons.length ? addons : undefined,
        mensagem: mensagem.trim() || undefined,
        website: data.website,
      });
      setSent(true);
    } catch (e) {
      if (e instanceof DeliveryError) {
        setHandoff(
          [
            `Olá, sou ${data.nome} e queria pedir um orçamento.`,
            plano && `Plano: ${plano.name}`,
            addons.length > 0 && `Extras: ${addons.join(", ")}`,
            mensagem.trim(),
            data.telefone && `Telefone: ${data.telefone}`,
            data.email && `Email: ${data.email}`,
          ]
            .filter(Boolean)
            .join("\n")
        );
        return;
      }
      setFailed(e instanceof Error ? e.message : "Não foi possível enviar");
    }
  };

  if (sent) {
    return (
      <div role="status" className="rise px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 text-center md:px-7">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check size={30} strokeWidth={2.5} aria-hidden="true" />
        </span>
        <h3 ref={headingRef} tabIndex={-1} className="subtitle mt-5 outline-none">Pedido enviado</h3>
        <p className="mx-auto mt-2 max-w-[34ch] text-muted-foreground">
          Obrigado. Vou ler com atenção e respondo pelo contacto que deixou.
        </p>
        <button type="button" onClick={onDone} className="btn btn-quiet mt-7 w-full">Voltar ao site</button>
      </div>
    );
  }

  if (handoff) {
    return (
      <div role="status" className="rise px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 md:px-7">
        <h3 ref={headingRef} tabIndex={-1} className="subtitle outline-none">Falta só um toque</h3>
        <p className="mt-2 text-muted-foreground">O pedido segue por WhatsApp ou email. A mensagem já está escrita, é só enviar.</p>
        <p className="mt-5 max-h-44 overflow-y-auto whitespace-pre-line break-words rounded-2xl bg-secondary px-4 py-3.5 text-sm">{handoff}</p>
        <a href={whatsappUrl(handoff)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
          <MessageCircle size={19} aria-hidden="true" />
          Enviar por WhatsApp
        </a>
        <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(handoff)}`} className="btn btn-quiet mt-2.5 w-full">
          Enviar por email
        </a>
      </div>
    );
  }

  const error = (name: "nome" | "email" | "telefone") =>
    errors[name] && (
      <p id={`q-${name}-erro`} className="mt-1.5 text-sm text-destructive">{errors[name]?.message}</p>
    );
  const field = (name: "nome" | "email" | "telefone") => ({
    ...register(name),
    id: `q-${name}`,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `q-${name}-erro` : undefined,
    className: inputClass,
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        if (step < 2) {
          e.preventDefault();
          setStep(step + 1);
          return;
        }
        handleSubmit(submit)(e);
      }}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="px-5 pt-3 md:px-7" role="progressbar" aria-label="Progresso do pedido" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
        <div className="h-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full w-full origin-left rounded-full bg-primary transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
            style={{ transform: `scaleX(${(step + 1) / 3})` }}
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 pt-6 md:px-7">
        <div key={step} className="rise [animation-duration:280ms]">
          <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold tracking-[-0.02em] outline-none">{STEPS[step]}</h3>

          {step === 0 && (
            <div className="mt-4 space-y-2.5">
              {[...planos.map((p) => ({ key: p.key, name: p.name, note: `desde ${p.preco_base} €` })), { key: "", name: "Ainda não sei", note: "ajudo a escolher" }].map((p) => (
                <button
                  key={p.key || "nao-sei"}
                  type="button"
                  onClick={() => choosePlano(p.key)}
                  className="press flex min-h-[4rem] w-full items-center justify-between gap-4 rounded-2xl bg-secondary px-5 text-left"
                >
                  <span className="font-semibold">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{p.note}</span>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">
                {plano ? `${plano.name}, desde ${plano.preco_base} €.` : "Sem plano escolhido."}{" "}
                <button type="button" onClick={() => setStep(0)} className="-my-2 py-2 font-medium text-foreground underline underline-offset-4">
                  Mudar
                </button>
              </p>
              {plano && plano.addons.length > 0 && (
                <fieldset className="mt-5">
                  <legend className="mb-2.5 text-sm font-medium">Quer juntar algum extra?</legend>
                  <div className="flex flex-wrap gap-2">
                    {plano.addons.map((a) => {
                      const on = addons.includes(a.text);
                      return (
                        <button
                          key={a.text}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setAddons(on ? addons.filter((x) => x !== a.text) : [...addons, a.text])}
                          className={cn("press min-h-11 rounded-full px-4 text-sm font-medium", on ? "bg-primary text-primary-foreground" : "bg-secondary")}
                        >
                          {a.text}
                          {a.preco ? ` +${a.preco} €` : ""}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}
              <label htmlFor="q-mensagem" className="mb-2 mt-6 block text-sm font-medium">
                O seu negócio e o que procura <span className="font-normal text-muted-foreground">(opcional)</span>
              </label>
              <textarea
                id="q-mensagem"
                rows={4}
                maxLength={2000}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Ex.: tenho um restaurante e quero receber reservas pelo site"
                className={cn(inputClass, "resize-none")}
              />
            </div>
          )}

          {step === 2 && (
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="q-nome" className="mb-2 block text-sm font-medium">Nome</label>
                <input type="text" autoComplete="name" {...field("nome")} />
                {error("nome")}
              </div>
              <div>
                <label htmlFor="q-telefone" className="mb-2 block text-sm font-medium">Telefone ou WhatsApp</label>
                <input type="tel" autoComplete="tel" {...field("telefone")} />
                {error("telefone")}
              </div>
              <div>
                <label htmlFor="q-email" className="mb-2 block text-sm font-medium">Email</label>
                <input type="email" autoComplete="email" {...field("email")} />
                {error("email")}
              </div>
              <p className="text-sm text-muted-foreground">
                Basta um dos dois contactos. Uso estes dados só para responder, como explico na{" "}
                <a href="/privacidade" target="_blank" className="text-foreground underline underline-offset-4">política de privacidade</a>.
              </p>
              <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {failed && <LeadError message={failed} draft={[plano && `Olá, queria um orçamento para: ${plano.name}.`, mensagem].filter(Boolean).join(" ")} />}
            </div>
          )}
        </div>
      </div>

      {step > 0 && (
        <div className="flex gap-2.5 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 md:px-7 md:pb-7">
          <button type="button" onClick={() => setStep(step - 1)} aria-label="Passo anterior" className="btn btn-quiet w-[3.25rem] shrink-0 px-0">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1">
            {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
            {step === 1 ? "Continuar" : isSubmitting ? "A enviar…" : "Enviar pedido"}
          </button>
        </div>
      )}
      {step === 0 && <div className="pb-[calc(0.5rem+env(safe-area-inset-bottom))]" />}
    </form>
  );
};

export default QuoteForm;
