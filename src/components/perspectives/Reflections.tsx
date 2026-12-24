import React, { useRef } from 'react';
import { REFLECTIONS, type ReflectionEntry } from '../../data/perspectivesData';
import { useSafeScrollReveal } from '../../motion/useScrollChoreography';
import styles from '../../pages/PerspectivesPage.module.css';

interface ReflectionsProps {
  chapterIndex: string;
}

const getLayoutClass = (layout: ReflectionEntry['layout']) => {
  switch (layout) {
    case 'opening':
      return styles.reflectionOpening;
    case 'split-right':
      return styles.reflectionSplitRight;
    case 'offset-left':
      return styles.reflectionOffsetLeft;
    case 'grounded':
    default:
      return styles.reflectionGrounded;
  }
};

export const Reflections: React.FC<ReflectionsProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useSafeScrollReveal(sectionRef, {
    selector: '[data-reflection]',
    y: 16,
    duration: 0.72,
    ease: 'power2.out',
    start: 'top 86%',
  });

  if (REFLECTIONS.length === 0) return null;

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <section
      ref={sectionRef}
      id="reflections"
      className={styles.section}
      aria-labelledby="reflections-heading"
    >
      <div className={styles.reflectionsTopBand}>
        <div className={styles.sectionHeader} style={{ borderTop: 'none', paddingTop: 0 }}>
          <span className={styles.eyebrow}>{chapterIndex} // REFLECTIONS</span>
          <h2 id="reflections-heading" className={styles.sectionTitle}>
            Reflections
          </h2>
        </div>

        <nav className={styles.reflectionsIndex} aria-label="Reflections contents index">
          <span className={styles.indexLabel}>INDEX // 01 — 04</span>
          <ol className={styles.indexList}>
            {REFLECTIONS.map((entry) => (
              <li key={entry.id}>
                <a
                  href={`#${entry.id}`}
                  onClick={(e) => handleAnchorClick(e, entry.id)}
                  className={styles.indexLink}
                >
                  <span className={styles.indexNum}>{entry.numeral}</span>
                  <span>{entry.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className={styles.reflectionsStream}>
        {REFLECTIONS.map((entry) => {
          const layoutClass = getLayoutClass(entry.layout);
          const headingId = `${entry.id}-title`;

          if (entry.layout === 'opening') {
            return (
              <article
                key={entry.id}
                id={entry.id}
                data-reflection
                aria-labelledby={headingId}
                className={`${styles.reflectionEntry} ${layoutClass}`}
              >
                <div className={styles.openingHeader}>
                  <span className={styles.reflectionNumeral}>{entry.numeral}</span>
                  <div>
                    <h3 id={headingId} className={styles.reflectionTitleLarge}>
                      {entry.title}
                    </h3>
                    <p className={styles.reflectionSubtitle}>{entry.subtitle}</p>
                  </div>
                </div>
                <div className={styles.openingColumns}>
                  <div className={styles.openingMargin} aria-hidden="true">
                    <span className={styles.crimsonTick} />
                  </div>
                  <div className={styles.reflectionProse}>
                    {entry.paragraphs.map((p, idx) => (
                      <p key={idx} className={styles.proseParagraph}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          }

          if (entry.layout === 'grounded') {
            return (
              <article
                key={entry.id}
                id={entry.id}
                data-reflection
                aria-labelledby={headingId}
                className={`${styles.reflectionEntry} ${layoutClass}`}
              >
                <div className={styles.groundedInner}>
                  <span className={styles.crimsonRuleShort} aria-hidden="true" />
                  <div className={styles.reflectionMetaLine}>
                    <span className={styles.reflectionCode}>REFLECTION {entry.numeral}</span>
                  </div>
                  <h3 id={headingId} className={styles.reflectionTitle}>
                    {entry.title}
                  </h3>
                  <p className={styles.reflectionSubtitle}>{entry.subtitle}</p>
                  <div className={styles.reflectionProse}>
                    {entry.paragraphs.map((p, idx) => (
                      <p key={idx} className={styles.proseParagraph}>
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={entry.id}
              id={entry.id}
              data-reflection
              aria-labelledby={headingId}
              className={`${styles.reflectionEntry} ${layoutClass}`}
            >
              <div className={styles.splitAside}>
                <span className={styles.reflectionNumeral}>{entry.numeral}</span>
                <h3 id={headingId} className={styles.reflectionTitle}>
                  {entry.title}
                </h3>
                <p className={styles.reflectionSubtitle}>{entry.subtitle}</p>
              </div>
              <div className={styles.reflectionProse}>
                {entry.paragraphs.map((p, idx) => (
                  <p key={idx} className={styles.proseParagraph}>
                    {p}
                  </p>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
