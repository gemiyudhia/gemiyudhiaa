import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';

const ProjectRow = ({ project }: { project: Project }) => {
  const hasDemo = project.demo && project.demo !== '-';

  return (
    <li className="py-6">
      {project.image && (
        <div className="relative mb-4 aspect-video overflow-hidden border border-hairline">
          <Image
            src={project.image}
            alt={`Tampilan ${project.title}`}
            fill
            sizes="(min-width: 672px) 624px, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-base sm:text-lg text-ink">{project.title}</h3>
        <div className="flex items-center gap-x-4 font-mono text-xs">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline pb-0.5 text-ink"
          >
            GitHub
          </a>
          {project.githubBackend && (
            <a
              href={project.githubBackend}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline pb-0.5 text-ink"
            >
              Backend
            </a>
          )}
          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline pb-0.5 text-moss flex items-center gap-x-1"
            >
              Demo <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>

      <p className="mt-2 text-sm text-graphite leading-relaxed max-w-md">
        {project.description}
      </p>
      <p className="mt-2 font-mono text-xs text-graphite">
        {project.tech.join(' · ')}
      </p>
    </li>
  );
};

export default ProjectRow;
