import Reveal from "@/components/Reveal";

const STEPS = [
  { title: "Conversamos", text: "Conte-me o que faz e o que precisa. Por mensagem, chamada ou pelo formulário." },
  { title: "Recebe a proposta", text: "O que vai ser feito e quanto custa, por escrito, antes de decidir." },
  { title: "Vê a página crescer", text: "Acompanha o site num endereço de teste e pede ajustes pelo caminho." },
  { title: "Vai para o ar", text: "Publico, ligo o domínio e confirmo que os contactos chegam até si." },
];

const Process = () => (
  <section className="shell pt-24 md:grid md:grid-cols-[1fr_1.25fr] md:gap-16 md:pt-36">
    <h2 className="title max-w-[14ch] md:sticky md:top-28 md:self-start">Quatro passos até estar online.</h2>
    <ol className="mt-9 md:mt-1">
      {STEPS.map((s, i) => (
        <li key={s.title} className="border-t border-border first:border-t-0 md:first:border-t">
          <Reveal className="grid grid-cols-[2.75rem_1fr] py-6 md:grid-cols-[5rem_1fr] md:py-9">
            <span aria-hidden="true" className="font-heading text-[1.375rem] font-semibold leading-[1.2] text-primary tabular-nums md:text-[1.75rem]">{i + 1}</span>
            <div>
              <h3 className="subtitle">{s.title}</h3>
              <p className="mt-2 max-w-[44ch] text-muted-foreground md:text-lg">{s.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

export default Process;
