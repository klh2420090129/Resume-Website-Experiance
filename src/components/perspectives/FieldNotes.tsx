import React, { useRef } from 'react';
import { FIELD_NOTES_ATLAS } from '../../data/perspectivesData';
import { useSafeScrollReveal } from '../../motion/useScrollChoreography';
import styles from '../../pages/PerspectivesPage.module.css';

interface FieldNotesProps {
  chapterIndex: string;
}

const TERRITORY_LINKS = [
  { id: 'territory-01', num: '01', label: 'Worlds' },
  { id: 'territory-02', num: '02', label: 'Stories & Ideas' },
  { id: 'territory-03', num: '03', label: 'Visual Influences' },
  { id: 'territory-04', num: '04', label: 'Curiosities' },
];

export const FieldNotes: React.FC<FieldNotesProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useSafeScrollReveal(sectionRef, {
    selector: '[data-territory-head]',
    y: 14,
    duration: 0.68,
    ease: 'power2.out',
    start: 'top 88%',
  });

  useSafeScrollReveal(sectionRef, {
    selector: '[data-curiosity-row]',
    x: -10,
    y: 0,
    duration: 0.5,
    ease: 'power2.out',
    start: 'top 90%',
  });

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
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
      id="field-notes"
      className={styles.section}
      aria-labelledby="field-notes-heading"
    >
      {/* Editorial Opening */}
      <div className={styles.atlasOpening}>
        <div className={styles.atlasIntroBlock}>
          <span className={styles.eyebrow}>
            {chapterIndex} // {FIELD_NOTES_ATLAS.eyebrowLabel}
          </span>
          <h2 id="field-notes-heading" className={styles.atlasHeadline}>
            {FIELD_NOTES_ATLAS.heading}
          </h2>
          <p className={styles.atlasLead}>{FIELD_NOTES_ATLAS.supporting}</p>
        </div>

        <nav className={styles.atlasNav} aria-label="Field Notes territories">
          <span className={styles.indexLabel}>TERRITORIES // 01 — 04</span>
          <ol className={styles.indexList}>
            {TERRITORY_LINKS.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  onClick={(e) => handleJump(e, t.id)}
                  className={styles.indexLink}
                >
                  <span className={styles.indexNum}>{t.num}</span>
                  <span>{t.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* TERRITORY 01 — WORLDS WORTH GETTING LOST IN */}
      <div id="territory-01" className={styles.territoryBlock}>
        <div className={styles.territoryHeader} data-territory-head>
          <div className={styles.territoryMetaRow}>
            <span className={styles.territoryCode}>TERRITORY 01 // INTERACTIVE WORLDS</span>
            <span className={styles.territoryScope}>SELECTED GAMING INTERESTS</span>
          </div>
          <h3 className={styles.territoryTitle}>Worlds Worth Getting Lost In</h3>
        </div>

        <ul className={styles.worldsCatalogue} aria-label="Selected interactive worlds">
          {FIELD_NOTES_ATLAS.worlds.map((world) => (
            <li key={world.index} className={styles.worldItem}>
              <span className={styles.worldIndex}>{world.index}</span>
              <span className={styles.worldTitle}>{world.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* TERRITORY 02 — STORIES & IDEAS */}
      <div id="territory-02" className={styles.territoryBlock}>
        <div className={styles.storiesLayout}>
          <div className={styles.storiesMargin} data-territory-head>
            <span className={styles.territoryCode}>TERRITORY 02 // LANGUAGE &amp; FORM</span>
            <h3 className={styles.territoryTitle}>Stories &amp; Ideas</h3>
            <p className={styles.storiesMarginNote}>
              An ongoing interest in written form, narrative structure, and how ideas are voiced.
            </p>
          </div>

          <div className={styles.storiesSpread}>
            {FIELD_NOTES_ATLAS.stories.map((item) => (
              <div key={item.label} className={styles.storyPassage}>
                <h4 className={styles.storyLabel}>{item.label}</h4>
                <p className={styles.storyNote}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TERRITORY 03 — VISUAL INFLUENCES */}
      <div id="territory-03" className={styles.territoryBlock}>
        <div className={styles.territoryHeader} data-territory-head>
          <div className={styles.territoryMetaRow}>
            <span className={styles.territoryCode}>TERRITORY 03 // VISUAL GRAMMAR</span>
            <span className={styles.territoryScope}>CREATIVE REFERENCES</span>
          </div>
          <h3 className={styles.territoryTitle}>Visual Influences</h3>
        </div>

        <div className={styles.visualIndexLayout}>
          <div className={styles.visualWorksColumn}>
            {FIELD_NOTES_ATLAS.visualReferences.map((refItem) => {
              const offsetClass =
                refItem.offset === 'center'
                  ? styles.visualWorkCenter
                  : refItem.offset === 'right'
                    ? styles.visualWorkRight
                    : styles.visualWorkLeft;
              return (
                <div key={refItem.code} className={`${styles.visualWorkRow} ${offsetClass}`}>
                  <span className={styles.visualWorkCode}>{refItem.code}</span>
                  <span className={styles.visualWorkTitle}>{refItem.title}</span>
                </div>
              );
            })}
          </div>

          <aside className={styles.visualDisciplinesAside}>
            <span className={styles.indexLabel}>AESTHETIC LENS</span>
            <ul className={styles.visualDisciplinesList}>
              {FIELD_NOTES_ATLAS.visualDisciplines.map((d) => (
                <li key={d} className={styles.visualDisciplineItem}>
                  {d}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>

      {/* TERRITORY 04 — THINGS THAT CATCH MY CURIOSITY */}
      <div id="territory-04" className={styles.territoryBlock}>
        <div className={styles.territoryHeader} data-territory-head>
          <div className={styles.territoryMetaRow}>
            <span className={styles.territoryCodeCuriosity}>
              TERRITORY 04 // OPEN INQUIRY
            </span>
            <span className={styles.territoryScope}>EXPLORATION &amp; TECHNOLOGY</span>
          </div>
          <h3 className={styles.territoryTitle}>Things That Catch My Curiosity</h3>
        </div>

        <div className={styles.curiosityLedger}>
          {FIELD_NOTES_ATLAS.curiosities.map((item) => (
            <div key={item.code} data-curiosity-row className={styles.curiosityRow}>
              <span className={styles.curiosityCode}>{item.code}</span>
              <span className={styles.curiositySubject}>{item.subject}</span>
              <span className={styles.curiosityDomain}>{item.domain}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
