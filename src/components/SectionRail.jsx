import { useEffect, useState } from 'react';
import { NAV } from '../content';

export default function SectionRail() {
  const [active, setActive] = useState('#overview');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sections = NAV.map(({ href }) => document.querySelector(href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="section-rail" aria-label="Section index">
      <ul>
        {NAV.map(({ href, label }) => {
          const isActive = active === href;
          return (
            <li key={href}>
              <a
                href={href}
                className={`rail-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span>{label}</span>
                <span className="rail-tick" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
