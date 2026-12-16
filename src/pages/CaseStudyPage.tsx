import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { FEATURED_PROJECTS, type DepthLevel } from '../data/systemsData';
import styles from './SystemsPage.module.css';

const SECTION_LABELS: Array<{ key: keyof (typeof FEATURED_PROJECTS)[number]['sections']; title: string }> = [
  { key: 'overview', title: '1. Overview' },
  { key: 'contribution', title: '2. My Contribution' },
  { key: 'architecture', title: '3. System Architecture' },
  { key: 'decisions', title: '4. Engineering Decisions' },
  { key: 'validation', title: '5. Validation and Limitations' },
  { key: 'reflections', title: '6. Reflections' },
];

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [depth, setDepth] = useState<DepthLevel>('understand');
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className={styles.page}>
        <PersistentNav />
        <main className={styles.main}>
          <h1 className={styles.headline}>Case Study Not Found</h1>
          <Link to="/systems" className={styles.caseLink}>
            ← Return to Systems
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <PersistentNav />
      <main className={styles.main}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/systems" className={styles.caseLink}>
            ← Back to Systems
          </Link>
          <div className={styles.metaRow}>
            <span>CASE STUDY // {project.index}</span>
            <span
              className={
                project.collaboration === 'Collaborative' ? styles.badgeCollab : styles.badgeSolo
              }
            >
              {project.collaboration}
            </span>
          </div>
          <h1 className={styles.headline}>{project.title}</h1>
          <p className={styles.supporting}>{project.tagline}</p>

          {/* Direct Depth Selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
            {(['understand', 'explore', 'investigate'] as DepthLevel[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDepth(level)}
                aria-pressed={depth === level}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${depth === level ? 'var(--accent-electric)' : 'var(--border-strong)'}`,
                  backgroundColor: depth === level ? 'var(--accent-electric-dim)' : 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {project.heroImage ? (
          <img
            src={project.heroImage}
            alt={`${project.title} application interface`}
            style={{
              width: '100%',
              height: 'auto',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              display: 'block',
            }}
          />
        ) : (
          <div className={styles.assetPlate}>{project.assetPlaceholder}</div>
        )}

        <div className={styles.twoCol}>
          {SECTION_LABELS.map(({ key, title }) => (
            <section key={key} className={styles.projectCard}>
              <h2 className={styles.projectTitle} style={{ fontSize: '1.15rem' }}>
                {title}
              </h2>
              <p className={styles.projectDesc}>{project.sections[key][depth]}</p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};
