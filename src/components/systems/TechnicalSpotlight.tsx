import React from 'react';
import { COMPILER_SPOTLIGHT } from '../../data/systemsData';
import styles from '../../pages/SystemsPage.module.css';

export const TechnicalSpotlight: React.FC = () => {
  return (
    <section aria-labelledby="spotlight-heading">
      <div className={styles.sectionHeader}>
        <h2 id="spotlight-heading" className={styles.sectionTitle}>
          Technical Spotlight — Compiler Design
        </h2>
        <span className={styles.sectionMeta}>CONNECTED SOLO PROJECTS // 02</span>
      </div>

      <div className={styles.spotlightGrid}>
        {COMPILER_SPOTLIGHT.map((item) => (
          <article key={item.slug} className={styles.spotlightCard}>
            <div className={styles.metaRow}>
              <span className={styles.badgeSolo}>{item.collaboration}</span>
              <span style={{ color: 'var(--text-muted)' }}>{item.subtitle}</span>
            </div>
            <h3 className={styles.projectTitle}>{item.title}</h3>
            <p className={styles.projectDesc}>{item.summary}</p>
            <div className={styles.pipelineRow} aria-label={`${item.title} compilation pipeline`}>
              {item.pipeline.map((stage) => (
                <span key={stage} className={styles.pipelineNode}>
                  {stage}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
