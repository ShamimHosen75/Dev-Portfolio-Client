import { useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projectCategoryLabels, projectFilters, projects, type Project, type ProjectFilter } from '../../data/projects';
import { useToast } from '../../context/ToastContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const ProjectCard = ({ project }: { project: Project }) => {
  const { showToast } = useToast();

  const liveLinkProps = project.liveUrl
    ? { href: project.liveUrl, target: '_blank', rel: 'noopener noreferrer' }
    : {
        href: '#projects',
        onClick: (e: MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          showToast('Live Demo', `The live demo for ${project.title} is available on request.`);
        },
      };

  return (
    <article className="group glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div className={`relative aspect-16/10 overflow-hidden border-b border-subtle bg-linear-to-br ${project.accent}`}>
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            width={640}
            height={400}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <span className="absolute top-3 right-3 font-mono text-[10px] px-2.5 py-0.5 rounded-full pill-neutral text-accent uppercase backdrop-blur-sm">
            {projectCategoryLabels[project.category]}
          </span>
        </div>

        <div className="p-6 space-y-3">
          <h3 className="text-lg font-bold text-primary">{project.title}</h3>
          <p className="text-sm text-secondary leading-relaxed">{project.description}</p>
          <ul className="flex flex-wrap gap-1.5 pt-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t} className="px-2.5 py-1 rounded-md text-[11px] font-mono pill-neutral">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-subtle flex items-center text-xs font-medium">
        <a {...liveLinkProps} className="inline-flex items-center gap-1 text-accent hover:underline">
          Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
};

export const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects with a purpose."
          description="Web and desktop software projects, presented with the tools and links available."
        />

        <Reveal className="flex flex-wrap items-center justify-center gap-2">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap items-center justify-center gap-2">
            {projectFilters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium ${active ? 'btn-accent' : 'pill-neutral pill-filter'}`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};
