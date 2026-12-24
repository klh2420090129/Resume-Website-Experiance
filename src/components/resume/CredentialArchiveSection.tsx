import React, { useMemo, useState } from 'react';
import {
  CREDENTIAL_COUNTS,
  CREDENTIAL_PRIVACY_NOTE,
  VERIFIED_CREDENTIALS,
  type CredentialFilterKey,
  type VerifiedCredential,
} from '../../data/credentialsData';
import styles from './CredentialArchiveSection.module.css';

interface CredentialArchiveSectionProps {
  onOpenCredential: (credential: VerifiedCredential) => void;
}

const FILTER_OPTIONS: { key: CredentialFilterKey; label: string; count: number }[] = [
  { key: 'all', label: 'All Records', count: CREDENTIAL_COUNTS.total },
  {
    key: 'certifications',
    label: 'Professional Certifications',
    count: CREDENTIAL_COUNTS.certifications,
  },
  {
    key: 'competency-training',
    label: 'Competency & Courses',
    count: CREDENTIAL_COUNTS.competencyAndTraining,
  },
];

/**
 * Screen-only interactive credential archive seated below the two-page A4 Resume sheet.
 * Excluded from @media print so the approved printable Resume remains a clean 2-page document.
 */
export const CredentialArchiveSection: React.FC<CredentialArchiveSectionProps> = ({
  onOpenCredential,
}) => {
  const [filter, setFilter] = useState<CredentialFilterKey>('all');

  const visibleCredentials = useMemo(() => {
    if (filter === 'all') return VERIFIED_CREDENTIALS;
    return VERIFIED_CREDENTIALS.filter((item) => item.categoryGroup === filter);
  }, [filter]);

  return (
    <section
      id="credential-archive"
      className={styles.archiveSection}
      aria-labelledby="heading-credential-archive"
    >
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <span className={styles.eyebrow}>ARCHIVE // 04 — INTERACTIVE CREDENTIAL INDEX</span>
          <span className={styles.summaryMeta}>
            {CREDENTIAL_COUNTS.total} VERIFIED · {CREDENTIAL_COUNTS.certifications} CERTIFICATIONS ·{' '}
            {CREDENTIAL_COUNTS.expired} EXPIRED
          </span>
        </div>

        <h2 id="heading-credential-archive" className={styles.heading}>
          Verified Credentials &amp; Source Certificates
        </h2>
        <p className={styles.subtitle}>
          Inspect the genuine source certificates behind section 05 of the Resume above—with zoom,
          multi-page viewing, direct downloads, and official verification links. Professional
          certifications are distinguished from course and specialization records.
        </p>

        <div className={styles.filterBar} role="group" aria-label="Filter credentials by type">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(opt.key)}
                className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
              >
                <span>{opt.label}</span>
                <span className={styles.filterCount}>{opt.count}</span>
              </button>
            );
          })}
        </div>
      </header>

      <ol className={styles.list}>
        {visibleCredentials.map((cred) => {
          const primaryId = cred.credentialIds[0];
          return (
            <li key={cred.id} className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowMetaTop}>
                  <span className={styles.rowIndex}>{cred.index}</span>
                  <span
                    className={`${styles.categoryTag} ${
                      cred.categoryGroup === 'certifications' ? styles.categoryPrimary : ''
                    }`}
                  >
                    {cred.category}
                  </span>
                  {cred.pageCount > 1 && (
                    <span className={styles.metaChip}>{cred.pageCount} PAGES · PDF</span>
                  )}
                  <span className={styles.metaChip}>
                    {cred.expiresDate ? `EXP ${cred.expiresDate.toUpperCase()}` : cred.status.toUpperCase()}
                  </span>
                </div>

                <h3 className={styles.credTitle}>{cred.title}</h3>
                <p className={styles.credSubline}>
                  <span>{cred.issuer}</span>
                  {cred.platform ? <span> · {cred.platform}</span> : null}
                  <span> · {cred.issueDate}</span>
                </p>
                {primaryId && (
                  <p className={styles.credIdLine}>
                    <span className={styles.credIdLabel}>{primaryId.label}:</span>{' '}
                    <code className={styles.credIdValue}>{primaryId.value}</code>
                  </p>
                )}
              </div>

              <div className={styles.rowActions}>
                <button
                  type="button"
                  className={styles.viewBtn}
                  onClick={() => onOpenCredential(cred)}
                  aria-label={`View certificate for ${cred.title}`}
                >
                  View Certificate
                </button>
                <a
                  href={cred.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyLink}
                  aria-label={`${cred.verificationLabel} for ${cred.title}`}
                >
                  Verify ↗
                </a>
              </div>
            </li>
          );
        })}
      </ol>

      <footer className={styles.archiveFooter}>
        <span className={styles.footerLabel}>PRIVACY BOUNDARY</span>
        <p className={styles.footerNote}>{CREDENTIAL_PRIVACY_NOTE}</p>
      </footer>
    </section>
  );
};
