import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Globe, MousePointer2 } from 'lucide-react';
import { projectCategoryLabels, projectFilters, projects, type Project, type ProjectFilter } from '../../data/projects';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

/** Scroll speed of the full-page preview, in pixels per second. */
const SCROLL_PX_PER_SEC = 520;
const MIN_SCROLL_SEC = 2.5;
const MAX_SCROLL_SEC = 16;

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** Measures how far the screenshot can travel inside its frame. */
const useScrollDistance = () => {
  const frameRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [distance, setDistance] = useState(0);

  const measure = useCallback(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    setDistance(Math.max(0, img.offsetHeight - frame.clientHeight));
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [measure]);

  return { frameRef, imgRef, distance, measure };
};

const SitePreview = ({ project }: { project: Project }) => {
  const { frameRef, imgRef, distance, measure } = useScrollDistance();
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const host = hostOf(project.liveUrl);

  const seconds = Math.min(MAX_SCROLL_SEC, Math.max(MIN_SCROLL_SEC, distance / SCROLL_PX_PER_SEC));
  const vars = { '--scroll-distance': `${distance}px`, '--scroll-duration': `${seconds}s` } as CSSProperties;

  return (
    <div className="border-b border-subtle">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-subtle bg-(--ide-bar)">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-sky-400/60" />
          <span className="w-2 h-2 rounded-full bg-blue-400/40" />
          <span className="w-2 h-2 rounded-full bg-slate-400/30" />
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-1.5 px-2.5 py-1 rounded-md pill-neutral font-mono text-[10px] text-secondary">
          <Globe className="w-3 h-3 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">{host}</span>
        </div>
        <span className="shrink-0 font-mono text-[10px] px-2.5 py-0.5 rounded-full pill-neutral text-accent uppercase">
          {projectCategoryLabels[project.category]}
        </span>
      </div>

      <button
        ref={frameRef}
        type="button"
        onClick={() => setActive((a) => !a)}
        onBlur={() => setActive(false)}
        aria-pressed={active}
        aria-label={`Preview the full ${project.title} website`}
        data-active={active || undefined}
        style={vars}
        className="scroll-preview relative block w-full aspect-16/10 overflow-hidden cursor-pointer bg-(--ide-bg) text-left"
      >
        {failed ? (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-br from-sky-500/15 to-blue-700/10">
            <Globe className="w-7 h-7 text-accent" aria-hidden="true" />
            <span className="font-mono text-xs text-secondary">{host}</span>
          </span>
        ) : (
          <img
            ref={imgRef}
            src={project.image}
            alt={`Full-page screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
            onLoad={measure}
            onError={() => setFailed(true)}
            className="scroll-preview-img absolute top-0 left-0 w-full h-auto"
          />
        )}
        {!failed && distance > 0 && (
          <span className="scroll-preview-hint absolute left-3 bottom-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium glass-card text-primary backdrop-blur-sm">
            <MousePointer2 className="w-3 h-3 text-accent" aria-hidden="true" />
            <span className="hint-hover">Hover to scroll the site</span>
            <span className="hint-tap">Tap to scroll the site</span>
          </span>
        )}
      </button>
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between h-full">
    <div>
      <SitePreview project={project} />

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
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-accent hover:underline"
      >
        Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </div>
  </article>
);

export const Projects = () => {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="site-container space-y-10">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Projects with a purpose."
          description="Live client websites I have built. Hover over a preview (or tap it on mobile) to scroll through the whole site."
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
