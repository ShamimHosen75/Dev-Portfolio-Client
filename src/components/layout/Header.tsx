import { useCallback, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { navItems, drawerNavItems } from '../../data/site';
import { useTheme } from '../../context/ThemeContext';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Monogram } from '../ui/Monogram';
import { NavDrawer } from './NavDrawer';

const trackedIds = drawerNavItems.map((n) => n.id);

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const activeId = useActiveSection(trackedIds);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const isDark = theme === 'dark';

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 glass-nav">
        <div className="site-container h-16 flex items-center justify-between gap-4">
          <a href="#top" className="text-2xl shrink-0" aria-label="Back to top">
            <Monogram />
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 text-sm font-medium text-secondary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link hover:text-accent ${activeId === item.id ? 'active' : ''}`}
                aria-current={activeId === item.id ? 'true' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="w-9 h-9 rounded-full btn-outline flex items-center justify-center"
            >
              {isDark ? <Sun className="w-4 h-4 text-sky-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium btn-outline"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              className="w-9 h-9 rounded-full btn-outline flex items-center justify-center"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 9h14M5 15h14" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <NavDrawer open={drawerOpen} onClose={closeDrawer} activeId={activeId} />
    </>
  );
};
