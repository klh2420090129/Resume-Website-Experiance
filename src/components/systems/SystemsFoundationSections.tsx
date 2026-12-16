import React from 'react';
import {
  ADDITIONAL_WORK,
  CAPABILITY_GROUPS,
  CERTIFICATIONS,
} from '../../data/systemsData';
import styles from '../../pages/SystemsPage.module.css';

export const SystemsFoundationSections: React.FC = () => {
  return (
    <>
      {/* Technical Capabilities */}
      <section aria-labelledby="capabilities-heading">
        <div className={styles.sectionHeader}>
          <h2 id="capabilities-heading" className={styles.sectionTitle}>
            Technical Capabilities
          </h2>
          <span className={styles.sectionMeta}>CORE DOMAINS</span>
        </div>
        <div className={styles.threeCol}>
          {CAPABILITY_GROUPS.map((group) => (
            <div key={group.label} className={styles.projectCard}>
              <h3 className={styles.projectTitle} style={{ fontSize: '1.15rem' }}>
                {group.label}
              </h3>
              <ul className={styles.stackList}>
                {group.items.map((item) => (
                  <li key={item} className={styles.stackItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Foundation */}
      <section aria-labelledby="foundation-heading">
        <div className={styles.sectionHeader}>
          <h2 id="foundation-heading" className={styles.sectionTitle}>
            Professional Foundation
          </h2>
          <span className={styles.sectionMeta}>CERTIFICATIONS</span>
        </div>
        <div className={styles.certGrid}>
          {CERTIFICATIONS.map((cert) => {
            const tierClass =
              cert.tier === 'primary'
                ? styles.certPrimary
                : cert.tier === 'secondary'
                  ? styles.certSecondary
                  : '';
            return (
              <div key={cert.title} className={`${styles.certCard} ${tierClass}`}>
                <span className={styles.sectionMeta}>{cert.issuer}</span>
                <h3 className={styles.projectTitle} style={{ fontSize: '1.1rem' }}>
                  {cert.title}
                </h3>
                {cert.date && (
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    {cert.date}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional Selected Work */}
      <section aria-labelledby="additional-work-heading">
        <div className={styles.sectionHeader}>
          <h2 id="additional-work-heading" className={styles.sectionTitle}>
            Additional Selected Work
          </h2>
          <span className={styles.sectionMeta}>SOLO EXPLORATIONS</span>
        </div>
        <div className={styles.twoCol}>
          {ADDITIONAL_WORK.map((work) => (
            <article key={work.title} className={styles.projectCard}>
              <div className={styles.metaRow}>
                <span className={styles.badgeSolo}>{work.collaboration}</span>
              </div>
              <h3 className={styles.projectTitle} style={{ fontSize: '1.2rem' }}>
                {work.title}
              </h3>
              <p className={styles.projectDesc}>{work.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
