import { ReactNode } from "react";
import Seo from "@/components/Seo";

interface LegalLayoutProps {
  title: string;
  description: string;
  path: string;
  lastUpdated: string;
  children: ReactNode;
}

const LegalLayout = ({ title, description, path, lastUpdated, children }: LegalLayoutProps) => (
  <main className="shell !max-w-[800px] pt-28 md:pt-36">
    <Seo title={`${title} | Augusto Dantas`} description={description} path={path} />
    <h1 className="title">{title}</h1>
    <p className="mt-4 text-sm text-muted-foreground">Última atualização: {lastUpdated}</p>
    <div className="mt-10 space-y-9">{children}</div>
  </main>
);

interface SectionProps {
  title: string;
  children: ReactNode;
}

export const LegalSection = ({ title, children }: SectionProps) => (
  <section className="space-y-3">
    <h2 className="text-xl font-semibold tracking-[-0.02em]">{title}</h2>
    <div className="space-y-3 leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline">
      {children}
    </div>
  </section>
);

export default LegalLayout;
