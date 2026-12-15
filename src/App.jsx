import { useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import AreasSection from './components/AreasSection';
import ClosingSection from './components/ClosingSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import IdeaSection from './components/IdeaSection';
import InterfaceSection from './components/InterfaceSection';
import SectionRail from './components/SectionRail';
import StatusSection from './components/StatusSection';

const THEME_KEY = 'deryxen-theme';

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(readStoredTheme);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    root.classList.toggle('theme-light', theme === 'light');
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* The page remains usable when storage is unavailable. */
    }
  }, [theme]);

  const toggleTheme = (origin) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion || !origin) {
      setTheme(next);
      return;
    }

    const root = document.documentElement;
    const { x, y } = origin;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${radius}px`);

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      transition.finished
        .catch(() => {})
        .finally(() => {
          root.style.removeProperty('--theme-x');
          root.style.removeProperty('--theme-y');
          root.style.removeProperty('--theme-r');
        });
    } catch {
      setTheme(next);
    }
  };

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <Header theme={theme} onToggleTheme={toggleTheme} />
      <SectionRail />

      <main id="main">
        <Hero />
        <IdeaSection />
        <InterfaceSection />
        <AreasSection />
        <StatusSection />
        <ClosingSection />
      </main>

      <Footer />
    </div>
  );
}
