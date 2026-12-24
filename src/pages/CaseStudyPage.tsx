import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { CodeFlowDossier } from '../components/systems/dossiers/CodeFlowDossier';
import { FormToFlowDossier } from '../components/systems/dossiers/FormToFlowDossier';
import { HazardousCargoDossier } from '../components/systems/dossiers/HazardousCargoDossier';
import { LdwLkaDossier } from '../components/systems/dossiers/LdwLkaDossier';
import {
  BoundaryNotice,
  DepthProse,
  DossierReadingShell,
  type ContinuityNeighbor,
  type DossierChapterDef,
} from '../components/systems/dossiers/ReadingRoomPrimitives';
import { ThreeAddrGenDossier } from '../components/systems/dossiers/ThreeAddrGenDossier';
import { TrustSealDossier } from '../components/systems/dossiers/TrustSealDossier';
import {
  findCaseStudyBySlug,
  getAvailableDepths,
  type CompilerProject,
  type DepthLevel,
  type FeaturedProject,
  type SystemsCaseStudy,
} from '../data/systemsData';
import styles from './CaseStudyPage.module.css';

const PRIMARY_DOSSIER_ORDER = [
  'form-to-flow',
  'hazardous-cargo-freight',
  'trustseal',
  'ldw-lka-simulator',
  'codeflow',
  'threeaddrgen',
] as const;

const HELD_CHAPTERS: DossierChapterDef[] = [
  { id: 'overview', code: '01', label: 'Overview' },
  { id: 'contribution', code: '02', label: 'Contribution' },
  { id: 'architecture', code: '03', label: 'Architecture' },
  { id: 'decisions', code: '04', label: 'Decisions' },
  { id: 'validation', code: '05', label: 'Validation' },
  { id: 'boundaries', code: '06', label: 'Archive Scope' },
];

const resolveNeighbor = (targetSlug: string | undefined): ContinuityNeighbor | undefined => {
  if (!targetSlug) return undefined;
  const item = findCaseStudyBySlug(targetSlug);
  return item ? { slug: item.slug, index: item.index, title: item.title } : undefined;
};

const HeldArchiveFallbackDossier: React.FC<{
  project: SystemsCaseStudy;
  availableDepths: DepthLevel[];
  activeDepth: DepthLevel;
  onChangeDepth: (depth: DepthLevel) => void;
}> = ({ project, availableDepths, activeDepth, onChangeDepth }) => (
  <DossierReadingShell
    project={project}
    classification="HELD ARCHIVE RECORD"
    problemStatement={project.tagline}
    developmentContext={project.roleSummary}
    chapters={HELD_CHAPTERS}
    availableDepths={availableDepths}
    activeDepth={activeDepth}
    onChangeDepth={onChangeDepth}
  >
    <section id="overview" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 01 // OVERVIEW</span>
        <h2 className={styles.chapterTitle}>Project Premise</h2>
      </header>
      <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
    </section>

    <section id="contribution" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 02 // CONTRIBUTION</span>
        <h2 className={styles.chapterTitle}>Engineering Scope</h2>
      </header>
      <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
    </section>

    <section id="architecture" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 03 // ARCHITECTURE</span>
        <h2 className={styles.chapterTitle}>Component Structure</h2>
      </header>
      <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
    </section>

    <section id="decisions" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 04 // DECISIONS</span>
        <h2 className={styles.chapterTitle}>Trade-Offs &amp; Design Choices</h2>
      </header>
      <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
    </section>

    <section id="validation" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 05 // VALIDATION</span>
        <h2 className={styles.chapterTitle}>Test State &amp; Reflections</h2>
      </header>
      <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
      <DepthProse
        entry={project.sections.reflections}
        activeDepth={activeDepth}
        showDepthIndicator={false}
      />
    </section>

    <section id="boundaries" className={styles.chapter}>
      <header className={styles.chapterHeader}>
        <span className={styles.chapterEyebrow}>SECTION 06 // ARCHIVE STATUS</span>
        <h2 className={styles.chapterTitle}>Held Archive Disclosures</h2>
      </header>
      <BoundaryNotice title="HELD ARCHIVE BOUNDARIES" items={project.limitations} />
    </section>
  </DossierReadingShell>
);

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = findCaseStudyBySlug(slug);

  const [depthState, setDepthState] = useState<{ slug: string; depth: DepthLevel }>({
    slug: '',
    depth: 'understand',
  });

  if (!project) {
    return (
      <div className={styles.page}>
        <PersistentNav />
        <main className={styles.mainShell}>
          <div className={styles.dossierBody}>
            <header className={styles.openingHeader}>
              <span className={styles.chapterEyebrow}>ROUTE // NOT FOUND</span>
              <h1 className={styles.headline}>Case Study Not Found</h1>
              <p className={styles.openingLead}>
                No verified Systems engineering dossier matches that route identifier.
              </p>
              <div>
                <Link to="/systems" className={styles.backLink}>
                  ← Return to Systems Architectural Hall
                </Link>
              </div>
            </header>
          </div>
        </main>
      </div>
    );
  }

  const availableDepths = getAvailableDepths(project.sections);
  const requestedDepth = depthState.slug === project.slug ? depthState.depth : 'understand';
  const activeDepth: DepthLevel = availableDepths.includes(requestedDepth)
    ? requestedDepth
    : 'understand';

  const handleChangeDepth = (depth: DepthLevel) => {
    setDepthState({ slug: project.slug, depth });
  };

  const orderIdx = PRIMARY_DOSSIER_ORDER.indexOf(
    project.slug as (typeof PRIMARY_DOSSIER_ORDER)[number],
  );
  const prevDossier = orderIdx > 0 ? resolveNeighbor(PRIMARY_DOSSIER_ORDER[orderIdx - 1]) : undefined;
  const nextDossier =
    orderIdx !== -1 && orderIdx < PRIMARY_DOSSIER_ORDER.length - 1
      ? resolveNeighbor(PRIMARY_DOSSIER_ORDER[orderIdx + 1])
      : undefined;

  const renderDossier = () => {
    switch (project.slug) {
      case 'form-to-flow':
        return (
          <FormToFlowDossier
            project={project as FeaturedProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      case 'hazardous-cargo-freight':
        return (
          <HazardousCargoDossier
            project={project as FeaturedProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      case 'trustseal':
        return (
          <TrustSealDossier
            project={project as FeaturedProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      case 'ldw-lka-simulator':
        return (
          <LdwLkaDossier
            project={project as FeaturedProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      case 'codeflow':
        return (
          <CodeFlowDossier
            project={project as CompilerProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      case 'threeaddrgen':
        return (
          <ThreeAddrGenDossier
            project={project as CompilerProject}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
            prevDossier={prevDossier}
            nextDossier={nextDossier}
          />
        );
      default:
        return (
          <HeldArchiveFallbackDossier
            project={project}
            availableDepths={availableDepths}
            activeDepth={activeDepth}
            onChangeDepth={handleChangeDepth}
          />
        );
    }
  };

  return (
    <div className={styles.page}>
      <PersistentNav />
      {renderDossier()}
    </div>
  );
};
