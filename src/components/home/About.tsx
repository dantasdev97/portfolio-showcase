import ProfileCard from "@/components/ProfileCard";
import Reveal from "@/components/Reveal";

const PATH = [
  { years: "2022 a 2024", title: "O Novo Nível", detail: "Web designer full stack, Portugal" },
  { years: "2020 a 2022", title: "Freelancer", detail: "Sites e aplicações web, Brasil" },
  { years: "2019 a 2020", title: "Análise e Desenvolvimento de Sistemas", detail: "Formação superior, São Paulo" },
];

const About = () => (
  <section id="sobre" className="shell pt-24 md:pt-36">
    <div className="grid gap-9 md:grid-cols-[1fr_1.25fr] md:items-center md:gap-16">
      <Reveal className="hidden md:block">
        <ProfileCard className="mx-auto max-w-[360px]" />
      </Reveal>
      <div>
        <h2 className="title max-w-[14ch]">Fala sempre com quem faz.</h2>
        <div className="lead mt-5 max-w-[48ch] space-y-4">
          <p>Sou brasileiro, vivo em Leiria e trato do seu projeto do primeiro desenho à última linha de código.</p>
          <p>Trabalho com WordPress, React e Next.js, e com automação e inteligência artificial quando poupam tempo a sério.</p>
        </div>
        <dl className="mt-8">
          {PATH.map((p) => (
            <div key={p.title} className="grid gap-x-6 border-t border-border py-4 sm:grid-cols-[7.5rem_1fr]">
              <dt className="text-sm leading-6 text-muted-foreground tabular-nums">{p.years}</dt>
              <dd>
                <span className="font-semibold">{p.title}</span>
                <span className="block text-muted-foreground">{p.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
