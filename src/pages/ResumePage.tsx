import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigationType } from 'react-router-dom';
import gsap from 'gsap';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { CredentialArchiveSection } from '../components/resume/CredentialArchiveSection';
import { CertificateViewer } from '../components/resume/CertificateViewer';
import { useRouteTransition } from '../motion/routeTransitionContext';
import { VERIFIED_CREDENTIALS, type VerifiedCredential } from '../data/credentialsData';
import {
  RESUME_CAPABILITIES,
  RESUME_CERTIFICATIONS,
  RESUME_COMMUNICATION,
  RESUME_EDUCATION,
  RESUME_IDENTITY,
  RESUME_LANGUAGES,
  RESUME_PROJECTS,
} from '../data/resumeData';
import styles from './ResumePage.module.css';

const SECTION_LINKS = [
  { id: 'summary', code: '01', label: 'Summary' },
  { id: 'education', code: '02', label: 'Education' },
  { id: 'engineering-work', code: '03', label: 'Selected Work' },
  { id: 'capabilities', code: '04', label: 'Capabilities' },
  { id: 'certifications', code: '05', label: 'Certifications' },
  { id: 'communication', code: '06', label: 'Communication & Languages' },
  { id: 'credential-archive', code: '07', label: 'Credential Archive' },
] as const;

export const ResumePage: React.FC = () => {
  const sheetRef = useRef<HTMLElement>(null);
  const navigationType = useNavigationType();
  const { suppressArrival } = useRouteTransition();
  const [activeCredential, setActiveCredential] = useState<VerifiedCredential | null>(null);

  const openCredentialById = (id: string) => {
    const match = VERIFIED_CREDENTIALS.find((c) => c.id === id);
    if (match) setActiveCredential(match);
  };

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Ruchit Dwara — Resume';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

    if (suppressArrival) {
      return;
    }

    if (navigationType === 'POP' || window.scrollY > 40) {
      gsap.set(sheet, { clearProps: 'opacity,transform' });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          sheet,
          { opacity: 0.72, y: 14 },
          { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out', clearProps: 'opacity,transform' },
        );
      }, sheetRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [navigationType, suppressArrival]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.page}>
      <div className={styles.envBackdrop} aria-hidden="true">
        <div className={styles.envDeskPlate} />
        <div className={styles.envDeskRuler} />
        <div className={styles.envGrain} />
        <div className={styles.envLampFalloff} />
      </div>
      <PersistentNav />

      <main className={styles.main}>
        {/* Screen-only document controls and section index */}
        <div className={styles.chromeWrap} data-as-unit="chrome">
          <div className={styles.utilityBar}>
            <div className={styles.utilityMeta}>
              <Link to="/systems" className={styles.backLink}>
                ← Systems Hall
              </Link>
              <span className={styles.metaDivider} aria-hidden="true">
                /
              </span>
              <span className={styles.metaTag}>DOCUMENT // 03 — SANITIZED PUBLIC EDITION</span>
            </div>

            <button type="button" className={styles.printBtn} onClick={handlePrint}>
              Print / Save as PDF
            </button>
          </div>

          <nav className={styles.sectionNav} aria-label="Resume sections">
            {SECTION_LINKS.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={styles.sectionNavLink}>
                <span className={styles.sectionNavCode}>{item.code}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Typeset Professional Document Sheet */}
        <article ref={sheetRef} className={styles.sheet} data-as-unit="sheet" aria-labelledby="resume-name">
          {/* Masthead / Identity */}
          <header className={styles.masthead}>
            <div className={styles.mastheadIdentity}>
              <h1 id="resume-name" className={styles.name}>
                {RESUME_IDENTITY.name}
              </h1>
              <p className={styles.positioning}>{RESUME_IDENTITY.positioning}</p>
              <p className={styles.academicLine}>{RESUME_IDENTITY.academicStatus}</p>
            </div>

            <address className={styles.profileLinks} aria-label="Public profile links">
              {RESUME_IDENTITY.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.profileLink}
                >
                  <span className={styles.profileLinkLabel}>{link.label}</span>
                  <span className={styles.profileLinkValue}>{link.display}</span>
                </a>
              ))}
            </address>
          </header>

          {/* 01 // Profile Summary */}
          <section id="summary" className={styles.section} aria-labelledby="heading-summary">
            <h2 id="heading-summary" className={styles.sectionHeading}>
              <span className={styles.sectionIndex}>01</span>
              <span>Profile Summary</span>
            </h2>
            <p className={styles.summaryProse}>{RESUME_IDENTITY.summary}</p>
          </section>

          {/* 02 // Education */}
          <section id="education" className={styles.section} aria-labelledby="heading-education">
            <h2 id="heading-education" className={styles.sectionHeading}>
              <span className={styles.sectionIndex}>02</span>
              <span>Education</span>
            </h2>
            <div className={styles.eduList}>
              {RESUME_EDUCATION.map((edu) => (
                <div key={edu.institution} className={styles.eduEntry}>
                  <div className={styles.entryTopRow}>
                    <h3 className={styles.entryTitle}>{edu.institution}</h3>
                    <span className={styles.entryDate}>{edu.timeline}</span>
                  </div>
                  <div className={styles.entrySubRow}>
                    <span className={styles.eduCredential}>{edu.credential}</span>
                    <span className={styles.eduLocation}>{edu.location}</span>
                  </div>
                  {edu.detail && <p className={styles.eduDetail}>{edu.detail}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* 03 // Selected Engineering Work */}
          <section
            id="engineering-work"
            className={styles.section}
            aria-labelledby="heading-engineering-work"
          >
            <div className={styles.sectionHeadingRow}>
              <h2 id="heading-engineering-work" className={styles.sectionHeading}>
                <span className={styles.sectionIndex}>03</span>
                <span>Selected Engineering Work</span>
              </h2>
              <span className={styles.sectionAside}>
                Project work (academic, collaborative &amp; solo) — not paid employment
              </span>
            </div>

            <div className={styles.projectList}>
              {RESUME_PROJECTS.map((project) => (
                <React.Fragment key={project.id}>
                  {project.id === 'threeaddrgen' && (
                    <p className={styles.printContinuation} aria-hidden="true">
                      <span className={styles.sectionIndex}>03</span>
                      <span>Selected Engineering Work — Continued</span>
                    </p>
                  )}
                  <div className={styles.projectEntry}>
                    <div className={styles.entryTopRow}>
                      <div className={styles.projectTitleGroup}>
                        <h3 className={styles.entryTitle}>
                          <Link to={`/systems/${project.slug}`} className={styles.projectTitleLink}>
                            {project.title}
                          </Link>
                        </h3>
                        <span className={styles.projectAttribution}>{project.attribution}</span>
                      </div>
                      <Link
                        to={`/systems/${project.slug}`}
                        className={styles.dossierLink}
                        aria-label={`Read ${project.title} engineering dossier in Systems`}
                      >
                        Dossier →
                      </Link>
                    </div>

                    <p className={styles.projectContext}>{project.context}</p>
                    <p className={styles.projectStack}>{project.stack}</p>

                    <ul className={styles.bulletList}>
                      {project.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    {project.note && <p className={styles.projectNote}>{project.note}</p>}
                  </div>
                </React.Fragment>
              ))}
            </div>

            <p className={styles.archiveLine}>
              Additional engineering builds (Hazardous Cargo Freight Planning Platform, LDW &amp;
              LKA Web Simulator, User Story Analyzer) are documented in{' '}
              <Link to="/systems" className={styles.inlineLink}>
                Systems
              </Link>
              <span className={styles.printRouteHint}> (/systems)</span>.
            </p>
          </section>

          {/* 04 // Technical Capabilities */}
          <section
            id="capabilities"
            className={styles.section}
            aria-labelledby="heading-capabilities"
          >
            <div className={styles.sectionHeadingRow}>
              <h2 id="heading-capabilities" className={styles.sectionHeading}>
                <span className={styles.sectionIndex}>04</span>
                <span>Technical Capabilities</span>
              </h2>
              <span className={styles.sectionAside}>
                Grouped by implementation evidence vs. foundational exposure
              </span>
            </div>

            <dl className={styles.capGrid}>
              {RESUME_CAPABILITIES.map((group) => (
                <div key={group.category} className={styles.capRow}>
                  <dt className={styles.capTerm}>
                    <span className={styles.capCategory}>{group.category}</span>
                    <span className={styles.capBasis}>{group.basis}</span>
                  </dt>
                  <dd className={styles.capDef}>{group.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 05 // Verified Certifications */}
          <section
            id="certifications"
            className={styles.section}
            aria-labelledby="heading-certifications"
          >
            <div className={styles.sectionHeadingRow}>
              <h2 id="heading-certifications" className={styles.sectionHeading}>
                <span className={styles.sectionIndex}>05</span>
                <span>Verified Certifications</span>
              </h2>
              <a href="#credential-archive" className={styles.archiveJumpLink}>
                Interactive Archive ↓
              </a>
            </div>

            <ul className={styles.certList}>
              {RESUME_CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className={styles.certRow}>
                  <div className={styles.certMain}>
                    <span className={styles.certTitle}>{cert.title}</span>
                    <span className={styles.certIssuer}>{cert.issuer}</span>
                  </div>
                  <div className={styles.certRight}>
                    <div className={styles.certDates}>
                      <span>{cert.date}</span>
                      {cert.expires && <span>{cert.expires}</span>}
                    </div>
                    <button
                      type="button"
                      className={styles.certViewBtn}
                      onClick={() => openCredentialById(cert.id)}
                      aria-label={`View source certificate for ${cert.title}`}
                    >
                      View →
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* 06 // Communication & Languages */}
          <section
            id="communication"
            className={styles.section}
            aria-labelledby="heading-communication"
          >
            <h2 id="heading-communication" className={styles.sectionHeading}>
              <span className={styles.sectionIndex}>06</span>
              <span>Communication &amp; Languages</span>
            </h2>

            <div className={styles.commLayout}>
              <div className={styles.commBlock}>
                <h3 className={styles.subHeading}>Communication &amp; Analytical Strengths</h3>
                <ul className={styles.commList}>
                  {RESUME_COMMUNICATION.map((item) => (
                    <li key={item.label} className={styles.commItem}>
                      <strong className={styles.commLabel}>{item.label}:</strong>{' '}
                      <span>{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.langBlock}>
                <h3 className={styles.subHeading}>Languages</h3>
                <dl className={styles.langList}>
                  {RESUME_LANGUAGES.map((lang) => (
                    <div key={lang.language} className={styles.langRow}>
                      <dt className={styles.langName}>{lang.language}</dt>
                      <dd className={styles.langLevel}>{lang.proficiency}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Document Colophon */}
          <footer className={styles.colophon}>
            <span>Ruchit Dwara — Curriculum Vitae · Sanitized Public Edition</span>
            <span className={styles.colophonNote}>
              Selected engineering projects and detailed technical case studies are available in the{' '}
              <Link to="/systems" className={styles.inlineLink}>
                Systems
              </Link>{' '}
              environment.
            </span>
          </footer>
        </article>

        {/* Screen-only Interactive Credential Archive (strictly excluded from A4 print) */}
        <CredentialArchiveSection onOpenCredential={setActiveCredential} />
      </main>

      {/* Screen-only Native Top-Layer Archival Document Viewer */}
      <CertificateViewer
        credential={activeCredential}
        credentials={VERIFIED_CREDENTIALS}
        onClose={() => setActiveCredential(null)}
        onSelectCredential={setActiveCredential}
      />
    </div>
  );
};
