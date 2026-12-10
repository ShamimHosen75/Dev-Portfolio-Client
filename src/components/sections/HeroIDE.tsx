import { useEffect, useMemo, useState, type ReactNode } from 'react';

type Lang = 'ts' | 'py';

const snippets: Record<Lang, { file: string; code: string }> = {
  ts: {
    file: 'app.ts',
    code: `interface Project {
  id: string;
  name: string;
  stack: string[];
  status: "active" | "shipped";
}

export async function deployProject(project: Project) {
  const timestamp = new Date().toISOString();
  return {
    ok: true,
    deployedAt: timestamp,
    release: project.name,
  };
}`,
  },
  py: {
    file: 'desktop.py',
    code: `import tkinter as tk
from tkinter import ttk
import sqlite3

class ProjectDesk(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Project Desk")
        self.geometry("960x600")
        self.db = sqlite3.connect("projects.db")
        self.frame = ttk.Frame(self, padding=20)
        self.frame.pack(fill="both", expand=True)
        ttk.Label(self.frame, text="Project Library").pack()`,
  },
};

const tabOrder: Lang[] = ['ts', 'py'];

const keywords: Record<Lang, Set<string>> = {
  py: new Set(['import', 'from', 'as', 'class', 'def', 'self', 'super', 'return', 'True', 'False']),
  ts: new Set(['interface', 'export', 'async', 'function', 'const', 'return', 'new', 'true', 'false']),
};
const types = new Set(['ProjectDesk', 'Project', 'Frame', 'Label', 'Date', 'string']);

const TOKEN_RE = /("[^"\n]*")|(\b\d+\b)|(\b[A-Za-z_]\w*\b)/g;
const TYPE_DELAY_MS = 18;

/** Lightweight syntax highlighter producing React nodes (no innerHTML). */
const highlight = (source: string, lang: Lang): ReactNode[] => {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of source.matchAll(TOKEN_RE)) {
    const [text, str, num, word] = match;
    const start = match.index ?? 0;
    if (start > last) out.push(source.slice(last, start));
    let cls: string | null = null;
    if (str) cls = 'tok-str';
    else if (num) cls = 'tok-num';
    else if (word && keywords[lang].has(word)) cls = 'tok-kw';
    else if (word && types.has(word)) cls = 'tok-type';
    out.push(
      cls ? (
        <span key={start} className={cls}>
          {text}
        </span>
      ) : (
        text
      ),
    );
    last = start + text.length;
  }
  if (last < source.length) out.push(source.slice(last));
  return out;
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const HeroIDE = () => {
  const [reduceMotion] = useState(prefersReducedMotion);
  const [lang, setLang] = useState<Lang>('py');
  const [run, setRun] = useState(0);
  const [chars, setChars] = useState(() => (reduceMotion ? snippets.py.code.length : 0));

  const source = snippets[lang].code;

  // Character-by-character typing; restarts whenever a tab is picked or Replay is pressed.
  useEffect(() => {
    if (reduceMotion) return;
    // restart() resets chars to 0 before this effect re-runs, so typing starts from the top.
    let typedCount = 0;
    let timer = 0;
    const step = () => {
      typedCount += 1;
      setChars(typedCount);
      if (typedCount < source.length) timer = window.setTimeout(step, TYPE_DELAY_MS);
    };
    timer = window.setTimeout(step, TYPE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [source, run, reduceMotion]);

  const restart = (next: Lang) => {
    setLang(next);
    setChars(reduceMotion ? snippets[next].code.length : 0);
    setRun((r) => r + 1);
  };

  const typed = source.slice(0, chars);
  const nodes = useMemo(() => highlight(typed, lang), [typed, lang]);
  const totalLines = source.split('\n').length;
  const typedLines = typed.split('\n');
  const ln = typedLines.length;
  const col = typedLines[typedLines.length - 1].length + 1;

  return (
    <div className="ide-card rounded-2xl overflow-hidden">
      <div className="ide-bar px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
          </div>
          <div className="flex items-center gap-3 font-mono text-xs" role="tablist" aria-label="Code samples">
            {tabOrder.map((key) => {
              const active = key === lang;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => restart(key)}
                  className={`py-1 border-b-2 transition ${
                    active
                      ? 'text-sky-300 border-sky-400 font-medium'
                      : 'text-slate-400 hover:text-slate-200 border-transparent'
                  }`}
                >
                  {snippets[key].file}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-sky-400" />
          </span>
          <span>Live Coding</span>
        </div>
      </div>

      <div
        className="p-4 sm:p-5 font-mono text-xs leading-6 min-h-[310px] sm:min-h-[345px] flex overflow-x-auto text-slate-200"
        role="tabpanel"
        aria-label={`${snippets[lang].file} source`}
      >
        <div className="select-none pr-4 mr-4 text-right text-slate-600 border-r border-slate-800/80 shrink-0" aria-hidden="true">
          {Array.from({ length: totalLines }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="m-0 flex-1 whitespace-pre">
          <code>{nodes}</code>
          <span className="typing-cursor" aria-hidden="true" />
        </pre>
      </div>

      <div className="ide-footer px-4 py-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>UTF-8 • TypeScript / Python</span>
        <div className="flex items-center gap-4">
          <span aria-live="off">
            Ln {ln}, Col {col}
          </span>
          <button type="button" onClick={() => restart(lang)} className="text-sky-400 hover:text-sky-300 transition">
            ↻ Replay
          </button>
        </div>
      </div>
    </div>
  );
};
