import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { m, type MotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projectImage, projects, techLabel, type Project } from "@/data/projects";
import { openWithTransition } from "@/lib/motion";

interface CardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

/** Cartão que fica preso no topo e recua enquanto o seguinte passa por cima. */
const ProjectCard = ({ project, index, total, progress }: CardProps) => {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const last = index === total - 1;
  const scale = useTransform(progress, [index / total, (index + 1) / total], [1, 0.93]);
  const image = projectImage(project);
  const to = `/projeto/${project.id}`;

  return (
    <li className="sticky top-4 pb-5 md:top-24 md:pb-8">
      <m.article style={{ scale: reduced || last ? 1 : scale }} className="origin-top">
        <Link
          to={to}
          onClick={(e) => openWithTransition(e, navigate, to)}
          className="press group block overflow-hidden rounded-[1.75rem] bg-card active:!scale-[0.985] md:grid md:min-h-[30rem] md:grid-cols-[1.35fr_1fr]"
        >
          <div data-media className="relative aspect-[5/4] overflow-hidden bg-secondary md:aspect-auto">
            {image && (
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 768px) 640px, 100vw"
                alt={`Site ${project.title} num telemóvel`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.12] object-cover transition-transform duration-700 ease-[var(--ease-out)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.17]"
              />
            )}
          </div>
          <div className="flex flex-col p-6 md:justify-between md:p-9">
            <div>
              <h3 className="text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[2.25rem]">{project.title}</h3>
              <p className="mt-3 text-muted-foreground md:text-lg">{project.desc}</p>
            </div>
            <div className="mt-5 flex items-end justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                {project.technologies.slice(0, 3).map((t) => techLabel(t.name)).join(", ")}
              </p>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary transition-colors duration-200 [@media(hover:hover)]:group-hover:bg-primary [@media(hover:hover)]:group-hover:text-primary-foreground">
                <ArrowUpRight size={22} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      </m.article>
    </li>
  );
};

const Projects = () => {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 96px", "end 96px"] });

  return (
  <section id="projetos" className="shell pt-16 md:pt-28">
    <h2 className="title max-w-[14ch]">Trabalho que já está no ar.</h2>
    <ul ref={ref} className="mt-9 md:mt-14">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </ul>
  </section>
  );
};

export default Projects;
