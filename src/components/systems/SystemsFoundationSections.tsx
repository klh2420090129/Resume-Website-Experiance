import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ADDITIONAL_WORK,
  CAPABILITY_TIERS,
  COMPILER_SPOTLIGHT,
  FEATURED_PROJECTS,
  getAvailableDepths,
  type CapabilityTierKey,
} from '../../data/systemsData';
import styles from '../../pages/SystemsPage.module.css';

type FilterMode = 'all' | CapabilityTierKey;

export const SystemsFoundationSections: React.FC = () => {
  const [capFilter, setCapFilter] = useState<FilterMode>('all');
  const [archiveImageId, setArchiveImageId] = useState<string>(
    ADDITIONAL_WORK[0]?.evidenceImages[0]?.id ?? 'mlops',
  );

  const visibleTiers =
    capFilter === 'all'
      ? CAPABILITY_TIERS
      : CAPABILITY_TIERS.filter((tier) => tier.key === capFilter);

  const archiveItem = ADDITIONAL_WORK[0];
  const archiveImage =
    archiveItem?.evidenceImages.find((img) => img.id === archiveImageId) ??
    archiveItem?.evidenceImages[0];

  const readingRoomProjects = [...FEATURED_PROJECTS, ...COMPILER_SPOTLIGHT];

  return (
    <>
      {/* SECTION E — TECHNICAL CAPABILITIES LEDGER */}
      <section
        id="capabilities"
        className={styles.sectionBlock}
        aria-labelledby="capabilities-heading"
      >
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>05 // TECHNICAL CAPABILITIES LEDGER</span>
            <h2 id="capabilities-heading" className={styles.sectionTitle}>
              What Has Actually Been Built, Used, Studied &amp; Certified
            </h2>
          </div>

          <div
            className={styles.instrumentTabs}
            role="group"
            aria-label="Filter capabilities by verification basis"
          >
            {(
              [
                ['all', 'All Tiers'],
                ['built', 'Built'],
                ['used', 'Used'],
                ['studied', 'Studied'],
                ['certified', 'Certified'],
              ] as Array<[FilterMode, string]>
            ).map(([key, label]) => {
              const active = capFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCapFilter(key)}
                  className={`${styles.instrumentTab} ${
                    active ? styles.instrumentTabActive : ''
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div key={capFilter} className={`${styles.ledgerGrid} ${styles.viewFade}`}>
          {visibleTiers.map((tier) => (
            <section
              key={tier.key}
              className={styles.ledgerTier}
              aria-labelledby={`tier-${tier.key}`}
            >
              <div className={styles.ledgerTierMeta}>
                <span className={styles.monoLabelAccent}>{tier.index}</span>
                <h3 id={`tier-${tier.key}`} className={styles.ledgerTierTitle}>
                  {tier.label}
                </h3>
                <p className={styles.ledgerTierPremise}>{tier.premise}</p>
              </div>
              <ul className={styles.ledgerEntries}>
                {tier.entries.map((entry) => (
                  <li key={entry.title} className={styles.ledgerRow}>
                    <span className={styles.ledgerEntryTitle}>{entry.title}</span>
                    <span className={styles.ledgerEntryEvidence}>{entry.evidence}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* SECTION F — ADDITIONAL SELECTED WORK (DELIBERATELY QUIET ARCHIVE) */}
      {archiveItem && (
        <section
          id="archive"
          className={`${styles.sectionBlock} ${styles.quietArchiveSection}`}
          aria-labelledby="archive-heading"
        >
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionEyebrow}>06 // ADDITIONAL SELECTED WORK</span>
              <h2 id="archive-heading" className={styles.sectionTitle}>
                Applied NLP &amp; Supervised Classification Archive
              </h2>
            </div>
            <span className={styles.sectionMeta}>SECONDARY ARCHIVE PLATE</span>
          </div>

          <article className={styles.quietArchiveCard}>
            <div className={styles.quietArchiveCopy}>
              <div className={styles.metaRow}>
                <span className={styles.indexCode}>{archiveItem.index}</span>
                <span className={styles.badgeSolo}>{archiveItem.badgeLabel}</span>
              </div>
              <h3 className={styles.subHeadline}>{archiveItem.title}</h3>
              <p className={styles.metricTag}>{archiveItem.testMetric}</p>
              <p className={styles.projectDesc}>{archiveItem.summary}</p>
              <p className={styles.attributionNote}>{archiveItem.clarification}</p>

              <ul className={styles.stackList} aria-label="User Story Analyzer stack">
                {archiveItem.stack.map((tech) => (
                  <li key={tech} className={styles.stackItem}>
                    {tech}
                  </li>
                ))}
              </ul>

              <div className={styles.boundaryBox}>
                <span className={styles.boundaryTitle}>DOCUMENTED BUGS &amp; SCOPE LIMITS</span>
                <ul className={styles.limitationsList}>
                  {archiveItem.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.quietArchiveVisual}>
              <div className={styles.instrumentFrame}>
                <div className={styles.instrumentChrome}>
                  <span className={styles.instrumentTitle}>
                    STREAMLIT SANDBOX // {archiveImage?.tabLabel.toUpperCase()}
                  </span>
                  <div
                    className={styles.instrumentTabs}
                    role="group"
                    aria-label="User Story Analyzer evidence views"
                  >
                    {archiveItem.evidenceImages.map((img) => {
                      const active = archiveImage?.id === img.id;
                      return (
                        <button
                          key={img.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setArchiveImageId(img.id)}
                          className={`${styles.instrumentTab} ${
                            active ? styles.instrumentTabActive : ''
                          }`}
                        >
                          {img.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {archiveImage && (
                  <img
                    key={archiveImage.id}
                    src={archiveImage.src}
                    alt={archiveImage.alt}
                    width={archiveImage.width}
                    height={archiveImage.height}
                    loading="lazy"
                    className={`${styles.evidenceImage} ${styles.viewFade}`}
                    style={{ aspectRatio: `${archiveImage.width} / ${archiveImage.height}` }}
                  />
                )}
                {archiveImage && (
                  <p className={styles.instrumentCaption}>{archiveImage.caption}</p>
                )}
              </div>
            </div>
          </article>
        </section>
      )}

      {/* SECTION H — CASE STUDY READING-ROOM ENTRY */}
      <section
        id="reading-rooms"
        className={styles.sectionBlock}
        aria-labelledby="reading-rooms-heading"
      >
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>07 // CASE STUDY READING-ROOM DISPATCH</span>
            <h2 id="reading-rooms-heading" className={styles.sectionTitle}>
              Inspect Deeper Architecture &amp; Engineering Notes
            </h2>
          </div>
          <span className={styles.sectionMeta}>SELECTABLE DEPTH: UNDERSTAND · EXPLORE · INVESTIGATE</span>
        </div>

        <ol className={styles.readingRoomIndex}>
          {readingRoomProjects.map((project) => {
            const depths = getAvailableDepths(project.sections);
            return (
              <li key={project.slug} className={styles.readingRoomRow}>
                <div className={styles.readingRoomInfo}>
                  <span className={styles.indexCode}>{project.index}</span>
                  <div>
                    <strong className={styles.readingRoomTitle}>{project.title}</strong>
                    <span className={styles.readingRoomSub}>{project.badgeLabel}</span>
                  </div>
                </div>

                <div className={styles.readingRoomActions}>
                  <span className={styles.monoLabelMuted}>
                    DEPTHS: {depths.map((d) => d.toUpperCase()).join(' / ')}
                  </span>
                  <Link
                    to={`/systems/${project.slug}`}
                    state={{ fromSystems: true }}
                    className={styles.caseLinkInline}
                  >
                    Open Dossier →
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* SECTION I — CLOSING BRIDGE */}
      <section id="closing-bridge" className={styles.closingBridge} aria-labelledby="bridge-heading">
        <div className={styles.closingBridgeInner}>
          <span className={styles.sectionEyebrow}>08 // CONTINUE EXPLORATION</span>
          <h2 id="bridge-heading" className={styles.closingTitle}>
            Move across the portfolio environments.
          </h2>
          <div className={styles.closingActions}>
            <Link to="/resume" className={styles.bridgePillPrimary}>
              Open Resume Shell
            </Link>
            <Link to="/perspectives" className={styles.bridgePillPerspectives}>
              Enter Perspectives →
            </Link>
            <Link to="/" className={styles.bridgePillSecondary}>
              Return to Threshold
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
