import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../../pages/SystemsPage.module.css';

export const SystemsIntro: React.FC = () => {
  return (
    <section id="overview" className={styles.introSection} aria-labelledby="systems-headline">
      <div className={styles.introGrid}>
        <div className={styles.introPrimary} data-sg-unit="sys-primary">
          <span className={styles.eyebrow} data-sys-intro="eyebrow">
            ENVIRONMENT // 01 — SYSTEMS HALL
          </span>
          <h1 id="systems-headline" className={styles.headline}>
            <span className={styles.headlinePhrase} data-sys-intro="line">
              Building software.
            </span>{' '}
            <span className={styles.headlinePhrase} data-sys-intro="line">
              Understanding systems.
            </span>
          </h1>
          <p className={styles.supporting} data-sys-intro="supporting">
            Computer Science undergraduate exploring cloud infrastructure, backend systems and
            practical software engineering. I&apos;m interested in how technology connects with
            real-world problems, how systems work beneath the surface, and how thoughtful engineering
            can turn complex requirements into useful solutions.
          </p>
        </div>

        <aside
          className={styles.introIndex}
          data-sys-intro="ledger"
          aria-label="Systems hall orientation index"
        >
          <div className={styles.introIndexHeader}>
            <span className={styles.monoLabelAccent}>EXHIBITION LEDGER</span>
            <span className={styles.monoLabelMuted}>01 — 07</span>
          </div>
          <ol className={styles.introIndexList}>
            <li data-sys-intro="ledger-item">
              <a href="#flagship" className={styles.introIndexLink}>
                <span className={styles.monoLabelAccent}>02</span>
                <span>Flagship — Form-To-Flow (Team of 03)</span>
              </a>
            </li>
            <li data-sys-intro="ledger-item">
              <a href="#exhibitions" className={styles.introIndexLink}>
                <span className={styles.monoLabelAccent}>03</span>
                <span>Architecture Matrix — Distributed · Security · SIL</span>
              </a>
            </li>
            <li data-sys-intro="ledger-item">
              <a href="#compilers" className={styles.introIndexLink}>
                <span className={styles.monoLabelAccent}>04</span>
                <span>Compiler Workbench — CodeFlow &amp; ThreeAddrGen</span>
              </a>
            </li>
            <li data-sys-intro="ledger-item">
              <a href="#capabilities" className={styles.introIndexLink}>
                <span className={styles.monoLabelAccent}>05</span>
                <span>Capabilities Ledger &amp; Foundations</span>
              </a>
            </li>
          </ol>
          <div className={styles.introIndexFooter} data-sys-intro="ledger-item">
            <Link to="/resume" className={styles.utilityLink}>
              Resume Document Shell →
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
