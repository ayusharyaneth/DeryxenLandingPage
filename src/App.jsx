import { useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import BackToTop from './components/BackToTop';
import CustomizationSection from './components/CustomizationSection';
import DownloadSection from './components/DownloadSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import FoundationSection from './components/FoundationSection';
import Header from './components/Header';
import Hero from './components/Hero';
import ReleaseCta from './components/ReleaseCta';

const THEME_KEY = 'deryxen-theme';

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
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
      ?.setAttribute('content', theme === 'dark' ? '#0b0e14' : '#f8f7f4');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* Continue cleanly when storage is unavailable. */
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
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero theme={theme} />
        <ExperienceSection />
        <CustomizationSection />
        <FoundationSection />
        <ReleaseCta />
        <DownloadSection />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
