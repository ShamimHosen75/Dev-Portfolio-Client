import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { projectCategoryLabels, projectFilters, projects, type Project, type ProjectFilter } from '../../data/projects';
import { useToast } from '../../context/ToastContext';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const ProjectCard = ({ project }: { project: Project }) => {
  const { showToast } = useToast();

  const linkProps = (url: string | undefined, kind: 'Live Demo' | 'Source Code') =>
    url
      ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
      : {
          href: '#projects',
          onClick: (e: MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            showToast(kind, `The ${kind.toLowerCase()} for ${project.title} is available on request.`);
          },
        };

  return (
    <article className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div
          className={`h-32 bg-linear-to-br ${project.accent} border-b border-subtle p-4 flex flex-col justify-between relative overflow-hidden`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400/60" />
              <span className="w-2 h-2 rounded-full bg-blue-400/40" />
              <span className="w-2 h-2 rounded-full bg-slate-400/30" />
            </div>
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full pill-neutral text-accent uppercase">
              {projectCategoryLabels[project.category]}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 opacity-70">
            <div className="h-8 rounded-lg bg-sky-400/10 border border-sky-400/15" />
            <div className="h-8 rounded-lg bg-sky-400/10 border border-sky-400/15 col-span-2" />
          </div>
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

      <div className="px-6 py-4 border-t border-subtle flex items-center gap-5 text-xs font-medium">
        <a {...linkProps(project.liveUrl, 'Live Demo')} className="inline-flex items-center gap-1 text-accent hover:underline">
          Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          {...linkProps(project.sourceUrl, 'Source Code')}
          className="inline-flex items-center gap-1 text-secondary hover:text-primary transition"
        >
          <Code2 className="w-3.5 h-3.5" /> Source Code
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
