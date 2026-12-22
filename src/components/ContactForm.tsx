import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { sendLead } from "@/lib/contact";
import LeadError from "@/components/LeadError";

const schema = z.object({
  nome: z.string().trim().min(2, "Indique o seu nome").max(80, "Nome demasiado longo"),
  email: z.string().trim().email("Email inválido"),
  mensagem: z.string().trim().min(1, "Escreva a sua mensagem").max(2000, "Máximo 2000 caracteres"),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const fieldClass =
  "w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-base md:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary aria-[invalid=true]:border-destructive transition-colors";

const ContactForm = () => {
  const id = useId();
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState("");
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setFailed("");
    try {
      await sendLead({
        origem: "contacto",
        nome: data.nome,
        email: data.email,
        mensagem: data.mensagem,
        website: data.website,
      });
      reset();
      setSent(true);
    } catch (e) {
      setFailed(e instanceof Error ? e.message : "Não foi possível enviar");
    }
  };

  if (sent) {
    return (
      <div role="status" className="rounded-xl border border-primary/30 bg-primary/10 p-6 text-center">
        <CheckCircle2 className="mx-auto text-primary" size={32} />
        <p className="mt-3 font-heading font-semibold">Mensagem enviada</p>
        <p className="mt-1 text-sm text-muted-foreground">Obrigado. Respondo assim que possível.</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-3 min-h-11 px-4 text-sm font-medium text-primary hover:underline"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  const field = (name: "nome" | "email" | "mensagem") => ({
    ...register(name),
    id: `${id}-${name}`,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${id}-${name}-erro` : undefined,
    className: fieldClass,
  });
  const error = (name: "nome" | "email" | "mensagem") =>
    errors[name] && (
      <p id={`${id}-${name}-erro`} className="mt-1 text-xs text-destructive">
        {errors[name]?.message}
      </p>
    );

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${id}-nome`} className="mb-1.5 block text-sm font-medium">Nome</label>
          <input type="text" autoComplete="name" {...field("nome")} />
          {error("nome")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium">Email</label>
          <input type="email" autoComplete="email" {...field("email")} />
          {error("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-mensagem`} className="mb-1.5 block text-sm font-medium">Mensagem</label>
        <textarea rows={4} {...field("mensagem")} />
        {error("mensagem")}
      </div>
      <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {failed && <LeadError message={failed} draft={getValues("mensagem")} />}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting && <Loader2 size={16} className="animate-spin" />}
        {isSubmitting ? "A enviar…" : "Enviar"}
      </button>
    </form>
  );
};

export default ContactForm;
