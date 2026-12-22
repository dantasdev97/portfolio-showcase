import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import LikeButton from "@/components/LikeButton";
import Seo from "@/components/Seo";
import ShareButtons from "@/components/ShareButtons";
import { useQuote } from "@/components/quote/quote-context";
import { projectImage, projects, projectSeo, techLabel } from "@/data/projects";
import { SITE_URL, absoluteUrl, authorRef } from "@/lib/seo";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { openQuote } = useQuote();
  const project = projects.find((p) => p.id === id);
  if (!project) return <NotFound />;

  const image = projectImage(project);
  // A primeira imagem já está no topo da página.
  const extras = project.gallery.filter((g) => g !== project.gallery.find((x) => x.type === "image"));
  const scores = [
    { label: "PageSpeed em telemóvel", value: project.pagespeed?.mobile },
    { label: "PageSpeed em computador", value: project.pagespeed?.desktop },
  ].filter((s) => s.value != null);
  const others = projects.filter((p) => p.id !== project.id).slice(0, 3);
  const projectPath = `/projeto/${project.id}`;
  const heroImage = image?.src ?? "/perfil.jpg";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.desc,
      url: absoluteUrl(projectPath),
      image: absoluteUrl(heroImage),
      keywords: project.tags.join(", "),
      inLanguage: "pt-PT",
      creator: authorRef,
      ...(project.liveUrl && { sameAs: project.liveUrl }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: project.title, item: absoluteUrl(projectPath) },
      ],
    },
  ];

  return (
    <main className="shell pt-20 md:pt-28">
      <Seo {...projectSeo(project)} path={projectPath} jsonLd={jsonLd} />
      <Link to="/#projetos" className="press inline-flex min-h-11 items-center gap-2 font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft size={18} aria-hidden="true" />
        Projetos
      </Link>

      {image && (
        <div className="mt-3 aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-secondary [view-transition-name:project-media] md:aspect-[2/1]">
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(min-width: 1160px) 1100px, calc(100vw - 2.5rem)"
            alt={`Site ${project.title} num telemóvel`}
            width={1280}
            height={1030}
            {...{ fetchpriority: "high" }}
            className="h-full w-full object-cover md:object-[50%_45%]"
          />
        </div>
      )}

      <div className="mt-9 grid gap-10 md:mt-14 md:grid-cols-[1.6fr_1fr] md:gap-16">
        <div>
          <h1 className="title">{project.title}</h1>
          <p className="mt-4 text-xl leading-snug text-foreground/90">{project.desc}</p>
          <div className="mt-8 max-w-[62ch] space-y-5 leading-[1.7] text-muted-foreground md:text-lg md:leading-[1.7]">
            {project.fullDescription.split("\n\n").map((p) => <p key={p}>{p}</p>)}
          </div>
          {project.challenges && (
            <>
              <h2 className="subtitle mt-10">O maior desafio</h2>
              <p className="mt-3 max-w-[62ch] leading-[1.7] text-muted-foreground md:text-lg md:leading-[1.7]">{project.challenges}</p>
            </>
          )}
          {extras.length > 0 && (
            <div className="mt-10 grid gap-4">
              {extras.map((item) =>
                item.type === "video" ? (
                  <video key={item.url} src={item.url} controls preload="metadata" className="w-full rounded-[1.5rem]" />
                ) : (
                  <img key={item.url} src={item.url} alt={item.alt || project.title} loading="lazy" className="w-full rounded-[1.5rem]" />
                )
              )}
            </div>
          )}
        </div>

        <aside className="panel h-fit p-6 md:sticky md:top-28 md:p-8">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-quiet w-full">
              Ver site ao vivo
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          <button type="button" onClick={() => openQuote()} className="btn btn-primary mt-2.5 w-full">Quero um site assim</button>
          {scores.length > 0 && (
            <dl className="mt-7">
              {scores.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between border-t border-border py-3">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="text-xl font-semibold tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <h2 className="mt-7 text-base font-semibold">Feito com</h2>
          <p className="mt-1.5 text-muted-foreground">{project.technologies.map((t) => techLabel(t.name)).join(", ")}</p>
          <div className="mt-7 space-y-5 border-t border-border pt-6">
            <LikeButton projectId={project.id} />
            <ShareButtons url={absoluteUrl(projectPath)} title={project.title} image={absoluteUrl(heroImage)} />
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <nav aria-labelledby="outros" className="mt-20 md:mt-28">
          <h2 id="outros" className="subtitle">Outros projetos</h2>
          <ul className="mt-5">
            {others.map((p) => (
              <li key={p.id} className="border-t border-border">
                <Link to={`/projeto/${p.id}`} className="press group flex min-h-[4.5rem] items-center justify-between gap-6 py-4">
                  <span>
                    <span className="font-heading text-xl font-semibold tracking-[-0.016em]">{p.title}</span>
                    <span className="mt-0.5 block text-muted-foreground">{p.desc}</span>
                  </span>
                  <ArrowUpRight size={22} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
};

export default ProjectDetail;
