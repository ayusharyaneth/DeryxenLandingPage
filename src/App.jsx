import { useEffect, useState } from 'react';
import AreasSection from './components/AreasSection';
import ClosingSection from './components/ClosingSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import IdeaSection from './components/IdeaSection';
import InterfaceSection from './components/InterfaceSection';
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

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    root.classList.toggle('theme-light', theme === 'light');
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* The page remains usable when storage is unavailable. */
    }
  }, [theme]);

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <Header
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />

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
