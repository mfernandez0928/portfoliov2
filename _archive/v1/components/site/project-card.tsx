import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { FadeIn } from "@/components/site/fade-in";
import type { Project } from "@/lib/portfolio-data";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <FadeIn className="surface-card group overflow-hidden p-5 sm:p-6">
      <div className="overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/70">
        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={720}
          priority={priority}
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-semibold text-white">{project.title}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
          </div>
          {project.featuredLabel ? (
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
              {project.featuredLabel}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Live Demo
              <ExternalLink className="h-4 w-4" />
            </Link>
          ) : null}
          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              GitHub
              <Github className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </div>
    </FadeIn>
  );
}
