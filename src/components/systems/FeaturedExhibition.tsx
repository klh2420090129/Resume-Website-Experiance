import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FEATURED_PROJECTS,
  type AttributionKind,
  type FeaturedProject,
} from '../../data/systemsData';
import { SystemsSchematic } from './SystemsSchematics';
import styles from '../../pages/SystemsPage.module.css';

function getBadgeClass(kind: AttributionKind): string {
  if (kind === 'solo') return styles.badgeSolo;
  if (kind === 'collaborative') return styles.badgeCollab;
  return styles.badgeMixed;
}

const SecondaryExhibitRow: React.FC<{
  project: FeaturedProject;
  layoutVariant: 'wide-media' | 'trustseal-editorial' | 'compact-meta';
}> = ({ project, layoutVariant }) => {
  const images = project.evidenceImages ?? [];
  const defaultMode = images[0]?.id ?? 'diagram';
  const [activeView, setActiveView] = useState<string>(defaultMode);
  const selectedImage = images.find((img) => img.id === activeView);
  const showDiagram = activeView === 'diagram' || !selectedImage;

  if (layoutVariant === 'trustseal-editorial') {
    const activeEvidenceImg = selectedImage ?? images[0];
    return (
      <article
        className={`${styles.exhibitRow} ${styles.exhibitRowTrustSeal}`}
        aria-labelledby={`exhibit-title-${project.slug}`}
      >
        {/* 1. Project identity and title + 2. Concise description & technical context */}
        <header className={styles.trustSealHeaderGrid}>
          <div className={styles.trustSealIdentity}>
            <div className={styles.metaRow}>
              <span className={styles.indexCode}>PLATE // {project.index}</span>
              <span className={getBadgeClass(project.attributionKind)}>{project.badgeLabel}</span>
            </div>
            <h3 id={`exhibit-title-${project.slug}`} className={styles.projectTitle}>
              {project.title}
            </h3>
            {project.attributionNote && (
              <p className={styles.attributionNote}>{project.attributionNote}</p>
            )}
          </div>

          <div className={styles.trustSealContext}>
            <p className={styles.projectDesc}>{project.roleSummary}</p>
            <p className={styles.techInlineList} aria-label={`${project.title} technologies`}>
              {project.stack.join(' · ')}
            </p>
          </div>
        </header>

        {/* 3. Authentic versus tampered evidence & 4. Cryptographic architecture topology */}
        <div className={styles.trustSealStageGrid}>
          <div className={styles.instrumentFrame}>
            <div className={styles.instrumentChrome}>
              <span className={styles.instrumentTitle}>
                LIVE CRYPTOGRAPHIC EVIDENCE // {activeEvidenceImg?.tabLabel.toUpperCase()}
              </span>
              <div
                className={styles.instrumentTabs}
                role="group"
                aria-label="TrustSeal verification scenarios"
              >
                {images.map((img) => {
                  const pressed = activeEvidenceImg?.id === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setActiveView(img.id)}
                      className={`${styles.instrumentTab} ${
                        pressed ? styles.instrumentTabActive : ''
                      }`}
                    >
                      {img.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeEvidenceImg && (
              <div key={activeEvidenceImg.id} className={`${styles.instrumentStage} ${styles.viewFade}`}>
                <img
                  src={activeEvidenceImg.src}
                  alt={activeEvidenceImg.alt}
                  width={activeEvidenceImg.width}
                  height={activeEvidenceImg.height}
                  loading="lazy"
                  className={styles.evidenceImage}
                  style={{ aspectRatio: `${activeEvidenceImg.width} / ${activeEvidenceImg.height}` }}
                />
              </div>
            )}

            <p className={styles.instrumentCaption}>{activeEvidenceImg?.caption}</p>
          </div>

          {project.schematicKey && (
            <div className={styles.instrumentFrame}>
              <div className={styles.instrumentChrome}>
                <span className={styles.instrumentTitle}>
                  ARCHITECTURE TOPOLOGY // {project.visualPlateLabel}
                </span>
              </div>
              <div className={styles.instrumentStage}>
                <SystemsSchematic schematic={project.schematicKey} />
              </div>
              <p className={styles.instrumentCaption}>
                Sequential X.509 v3 certificate trust, streamed 64 KB SHA-512 digest, and RSA-PSS
                signature verification persisted to SQLite without exposing private key material.
              </p>
            </div>
          )}
        </div>

        {/* 5. Verification boundaries and technical qualifications */}
        <footer className={styles.trustSealFooterGrid}>
          <div className={styles.boundaryLineBlock}>
            <span className={styles.boundaryTitle}>VERIFICATION BOUNDARIES &amp; QUALIFICATIONS</span>
            <ul className={styles.limitationsList}>
              {project.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <Link
            to={`/systems/${project.slug}`}
            state={{ fromSystems: true }}
            className={styles.caseLink}
          >
            Open Case Study ({project.index}) →
          </Link>
        </footer>
      </article>
    );
  }

  const variantClass =
    layoutVariant === 'compact-meta' ? styles.exhibitRowCompactMeta : styles.exhibitRowStandard;

  return (
    <article
      className={`${styles.exhibitRow} ${variantClass}`}
      aria-labelledby={`exhibit-title-${project.slug}`}
    >
      <div className={styles.exhibitMetaColumn}>
        <div className={styles.metaRow}>
          <span className={styles.indexCode}>PLATE // {project.index}</span>
          <span className={getBadgeClass(project.attributionKind)}>{project.badgeLabel}</span>
        </div>

        <h3 id={`exhibit-title-${project.slug}`} className={styles.projectTitle}>
          {project.title}
        </h3>

        {project.attributionNote && (
          <p className={styles.attributionNote}>{project.attributionNote}</p>
        )}

        <p className={styles.projectDesc}>{project.roleSummary}</p>

        <ul className={styles.stackList} aria-label={`${project.title} technologies`}>
          {project.stack.map((tech) => (
            <li key={tech} className={styles.stackItem}>
              {tech}
            </li>
          ))}
        </ul>

        <div className={styles.boundaryBox}>
          <span className={styles.boundaryTitle}>SCOPE &amp; VERIFICATION BOUNDARIES</span>
          <ul className={styles.limitationsList}>
            {project.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <Link
          to={`/systems/${project.slug}`}
          state={{ fromSystems: true }}
          className={styles.caseLink}
        >
          Open Case Study ({project.index}) →
        </Link>
      </div>

      <div className={styles.exhibitVisualColumn}>
        <div className={styles.instrumentFrame}>
          <div className={styles.instrumentChrome}>
            <span className={styles.instrumentTitle}>
              {showDiagram ? project.visualPlateLabel : selectedImage.tabLabel.toUpperCase()}
            </span>
            <div
              className={styles.instrumentTabs}
              role="group"
              aria-label={`${project.title} inspection views`}
            >
              {images.map((img) => {
                const pressed = activeView === img.id;
                return (
                  <button
                    key={img.id}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setActiveView(img.id)}
                    className={`${styles.instrumentTab} ${
                      pressed ? styles.instrumentTabActive : ''
                    }`}
                  >
                    {img.tabLabel}
                  </button>
                );
              })}
              {project.schematicKey && (
                <button
                  type="button"
                  aria-pressed={showDiagram}
                  onClick={() => setActiveView('diagram')}
                  className={`${styles.instrumentTab} ${
                    showDiagram ? styles.instrumentTabActive : ''
                  }`}
                >
                  System Topology
                </button>
              )}
            </div>
          </div>

          <div key={showDiagram ? 'diagram' : selectedImage?.id} className={`${styles.instrumentStage} ${styles.viewFade}`}>
            {showDiagram && project.schematicKey ? (
              <SystemsSchematic schematic={project.schematicKey} />
            ) : (
              selectedImage && (
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={selectedImage.width}
                  height={selectedImage.height}
                  loading="lazy"
                  className={styles.evidenceImage}
                  style={{ aspectRatio: `${selectedImage.width} / ${selectedImage.height}` }}
                />
              )
            )}
          </div>

          <p className={styles.instrumentCaption}>
            {showDiagram
              ? project.tagline
              : selectedImage?.caption}
          </p>
        </div>
      </div>
    </article>
  );
};

export const FeaturedExhibition: React.FC = () => {
  const [flagship, ...secondaryExhibits] = FEATURED_PROJECTS;
  const flagshipImages = flagship.evidenceImages ?? [];
  const [activeFlagshipId, setActiveFlagshipId] = useState<string>(
    flagshipImages[0]?.id ?? 'overview',
  );
  const currentFlagshipImg =
    flagshipImages.find((img) => img.id === activeFlagshipId) ?? flagshipImages[0];
  const isInitialLcp = currentFlagshipImg?.id === 'overview';

  return (
    <>
      {/* SECTION B — FLAGSHIP EXHIBITION */}
      <section id="flagship" className={styles.sectionBlock} aria-labelledby="flagship-heading">
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>02 // FLAGSHIP EXHIBITION</span>
            <h2 id="flagship-heading" className={styles.sectionTitle}>
              {flagship.title}
            </h2>
          </div>
          <span className={styles.sectionMeta}>60/40 SYSTEM BAY · TEAM OF 03</span>
        </div>

        <article className={styles.flagshipBay}>
          <div className={styles.flagshipViewportCol}>
            <div className={styles.instrumentFrame}>
              <div className={styles.instrumentChrome}>
                <span className={styles.instrumentTitle}>
                  SANITISED LIVE CAPTURE // {currentFlagshipImg?.tabLabel.toUpperCase()}
                </span>
                <div
                  className={styles.instrumentTabs}
                  role="group"
                  aria-label="Form-To-Flow capture switcher"
                >
                  {flagshipImages.map((img) => {
                    const active = currentFlagshipImg?.id === img.id;
                    return (
                      <button
                        key={img.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveFlagshipId(img.id)}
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

              {currentFlagshipImg && (
                <div key={currentFlagshipImg.id} className={`${styles.flagshipMediaFrame} ${styles.viewFade}`}>
                  <img
                    src={currentFlagshipImg.src}
                    alt={currentFlagshipImg.alt}
                    width={currentFlagshipImg.width}
                    height={currentFlagshipImg.height}
                    loading={isInitialLcp ? 'eager' : 'lazy'}
                    fetchPriority={isInitialLcp ? 'high' : undefined}
                    className={styles.evidenceImage}
                    style={{
                      aspectRatio: `${currentFlagshipImg.width} / ${currentFlagshipImg.height}`,
                    }}
                  />
                </div>
              )}

              {currentFlagshipImg && (
                <p className={styles.instrumentCaption}>{currentFlagshipImg.caption}</p>
              )}
            </div>
          </div>

          <div className={styles.flagshipSpecCol}>
            <div className={styles.metaRow}>
              <span className={styles.indexCode}>{flagship.index} // FLAGSHIP</span>
              <span className={styles.badgeCollab}>{flagship.badgeLabel}</span>
            </div>

            <h3 className={styles.flagshipHeadline}>{flagship.tagline}</h3>

            <p className={styles.flagshipLead}>
              Built with K Dheeran and B Deepak. Authored backend workflows, authentication &amp;
              OAuth integration, QR pass compositing (Sharp), Nodemailer dispatch handlers, CSV/XLSX
              guest ingestion, and connected UI flows.
            </p>

            <p className={styles.techInlineList} aria-label="Form-To-Flow stack">
              {flagship.stack.join(' · ')}
            </p>

            <div className={styles.boundaryLineBlock}>
              <span className={styles.boundaryTitle}>IMPLEMENTED VS. STUBBED BOUNDARIES</span>
              <ul className={styles.limitationsList}>
                <li>
                  One-way <code>.csv/.xlsx/.xls</code> import rather than bidirectional live Google
                  Sheets synchronization.
                </li>
                <li>
                  Dashboard verified-check-in KPI (<code>0.4</code> multiplier) and{' '}
                  <code>/api/events/[id]/stats</code> (<code>sent: 0</code>) contain stubbed
                  metrics; dispatch defaults to <code>smtp.ethereal.email</code>.
                </li>
              </ul>
            </div>

            <Link
              to={`/systems/${flagship.slug}`}
              state={{ fromSystems: true }}
              className={styles.caseLink}
            >
              Inspect Flagship Case Study →
            </Link>
          </div>
        </article>
      </section>

      {/* SECTION C — ASYMMETRIC SECONDARY EXHIBITIONS */}
      <section
        id="exhibitions"
        className={styles.sectionBlock}
        aria-labelledby="exhibitions-heading"
      >
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>03 // SECONDARY ENGINEERING EXHIBITIONS</span>
            <h2 id="exhibitions-heading" className={styles.sectionTitle}>
              Distributed Constraint, Cryptographic &amp; Simulation Systems
            </h2>
          </div>
          <span className={styles.sectionMeta}>
            VERIFIED SCREENSHOTS + SOURCE TOPOLOGIES · {secondaryExhibits.length} SYSTEMS
          </span>
        </div>

        <div className={styles.exhibitMatrix}>
          {secondaryExhibits.map((project, idx) => {
            const layoutVariant =
              idx === 1 ? 'trustseal-editorial' : idx === 2 ? 'compact-meta' : 'wide-media';
            return (
              <SecondaryExhibitRow
                key={project.slug}
                project={project}
                layoutVariant={layoutVariant}
              />
            );
          })}
        </div>
      </section>
    </>
  );
};
