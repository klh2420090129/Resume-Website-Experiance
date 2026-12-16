import React from 'react';
import styles from '../../pages/SystemsPage.module.css';

export const SystemsIntro: React.FC = () => {
  return (
    <section className={styles.intro} aria-labelledby="systems-headline">
      <div>
        <span className={styles.eyebrow}>ENVIRONMENT // 01 — SYSTEMS</span>
        <h1 id="systems-headline" className={styles.headline}>
          Building software.
          <br />
          Understanding systems.
        </h1>
      </div>
      <p className={styles.supporting}>
        Computer Science undergraduate exploring cloud infrastructure, backend systems and practical
        software engineering. I&apos;m interested in how technology connects with real-world problems,
        how systems work beneath the surface, and how thoughtful engineering can turn complex
        requirements into useful solutions.
      </p>
    </section>
  );
};
