import React from 'react';
import { Link } from 'react-router-dom';
import { PersistentNav } from '../components/navigation/PersistentNav';
import styles from './ThresholdPage.module.css';

interface EnvironmentPlaceholderProps {
  code: string;
  title: string;
  description: string;
}

export const EnvironmentPlaceholder: React.FC<EnvironmentPlaceholderProps> = ({
  code,
  title,
  description,
}) => {
  return (
    <div className={styles.page}>
      <PersistentNav />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.identityLine}>
            <span className={styles.identityTag}>{code}</span>
          </div>
          <h1 className={styles.headline}>{title}</h1>
          <p className={styles.supporting}>{description}</p>
          <div className={styles.entryActions}>
            <Link to="/" className={styles.btnSecondary}>
              Return to Threshold
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
