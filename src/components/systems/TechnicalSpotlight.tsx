import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPILER_SPOTLIGHT, type CompilerProject } from '../../data/systemsData';
import { SystemsSchematic } from './SystemsSchematics';
import styles from '../../pages/SystemsPage.module.css';

const CompilerBay: React.FC<{ project: CompilerProject }> = ({ project }) => {
  const images = project.evidenceImages ?? [];
  const [activeTab, setActiveTab] = useState<string>('diagram');
  const selectedImg = images.find((img) => img.id === activeTab);
  const showDiagram = activeTab === 'diagram' || !selectedImg;
  const badgeClass =
    project.attributionKind === 'solo' ? styles.badgeSolo : styles.badgeMixed;
  const shortBadge =
    project.attributionKind === 'solo' ? 'SOLO VERIFIED' : 'HACKATHON BUILD // PS-06';

  return (
    <article
      className={styles.compilerBay}
      aria-labelledby={`compiler-title-${project.slug}`}
    >
      <header className={styles.compilerBayHeader}>
        <div className={styles.compilerHeaderPrimary}>
          <div className={styles.metaRow}>
            <span className={styles.indexCode}>WORKBENCH // {project.index}</span>
            <span className={badgeClass}>{shortBadge}</span>
            <span className={styles.metricTag}>{project.testMetric}</span>
          </div>
          <h3 id={`compiler-title-${project.slug}`} className={styles.compilerTitle}>
            {project.title}
          </h3>
          <p className={styles.compilerSubtitle}>{project.subtitle}</p>
        </div>

        <Link
          to={`/systems/${project.slug}`}
          state={{ fromSystems: true }}
          className={styles.caseLink}
        >
          Open Compiler Dossier →
        </Link>
      </header>

      <div className={styles.compilerBodyGrid}>
        <div className={styles.compilerVisualCol}>
          <div className={styles.instrumentFrame}>
            <div className={styles.instrumentChrome}>
              <span className={styles.instrumentTitle}>
                {showDiagram
                  ? project.visualPlateLabel
                  : `${project.title.toUpperCase()} // ${selectedImg.tabLabel.toUpperCase()}`}
              </span>
              <div
                className={styles.instrumentTabs}
                role="group"
                aria-label={`${project.title} compiler views`}
              >
                {project.schematicKey && (
                  <button
                    type="button"
                    aria-pressed={showDiagram}
                    onClick={() => setActiveTab('diagram')}
                    className={`${styles.instrumentTab} ${
                      showDiagram ? styles.instrumentTabActive : ''
                    }`}
                  >
                    Architecture SVG
                  </button>
                )}
                {images.map((img) => {
                  const active = activeTab === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveTab(img.id)}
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

            <div key={showDiagram ? 'diagram' : selectedImg?.id} className={`${styles.instrumentStage} ${styles.viewFade}`}>
              {showDiagram && project.schematicKey ? (
                <SystemsSchematic schematic={project.schematicKey} />
              ) : (
                selectedImg && (
                  <img
                    src={selectedImg.src}
                    alt={selectedImg.alt}
                    width={selectedImg.width}
                    height={selectedImg.height}
                    loading="lazy"
                    className={styles.evidenceImage}
                    style={{ aspectRatio: `${selectedImg.width} / ${selectedImg.height}` }}
                  />
                )
              )}
            </div>

            <p className={styles.instrumentCaption}>
              {showDiagram ? project.summary : selectedImg?.caption}
            </p>
          </div>
        </div>

        <div className={styles.compilerSpecCol}>
          {project.attributionNote && (
            <p className={styles.attributionNote}>{project.attributionNote}</p>
          )}

          {project.branchTopology ? (
            <div className={styles.branchGroup} aria-label={`${project.title} branching architecture`}>
              <span className={styles.boundaryTitle}>NON-LINEAR PASS TOPOLOGY</span>
              <div className={styles.branchParallel}>
                {project.branchTopology.parallelBranches.map((branch) => (
                  <div key={branch.name} className={styles.branchNode}>
                    <strong className={styles.strongText}>{branch.name}</strong>
                    <span>{branch.detail}</span>
                  </div>
                ))}
              </div>
              <div className={styles.branchNode}>
                <strong className={styles.accentText}>{project.branchTopology.convergeStage}</strong>
                <span>Loop: {project.branchTopology.feedbackLoop}</span>
              </div>
            </div>
          ) : (
            <div className={styles.branchGroup} aria-label={`${project.title} sequential pipeline groups`}>
              <span className={styles.boundaryTitle}>SEQUENTIAL 12-PHASE PIPELINE (pipeline.py)</span>
              <ul className={styles.compilerStageDigest}>
                <li className={styles.compilerStageRow}>
                  <span className={styles.monoLabelAccent}>01–04</span>
                  <span>Lexer, LL(1) Parser, Typed AST &amp; Scoped SymbolTable</span>
                </li>
                <li className={styles.compilerStageRow}>
                  <span className={styles.monoLabelAccent}>05–07</span>
                  <span>TAC Quadruples, Basic Block Leaders &amp; CFG Graph</span>
                </li>
                <li className={styles.compilerStageRow}>
                  <span className={styles.monoLabelAccent}>08–09</span>
                  <span>Multi-Pass Optimizer + Step Reasoning Trace</span>
                </li>
                <li className={styles.compilerStageRow}>
                  <span className={styles.monoLabelAccent}>10–12</span>
                  <span>Stack Bytecode &amp; Traced Custom VM (Zero eval)</span>
                </li>
              </ul>
            </div>
          )}

          <div className={styles.boundaryLineBlock}>
            <span className={styles.boundaryTitle}>TECHNICAL BOUNDARIES &amp; CAVEATS</span>
            <ul className={styles.limitationsList}>
              {project.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
};

export const TechnicalSpotlight: React.FC = () => {
  return (
    <section
      id="compilers"
      className={`${styles.sectionBlock} ${styles.workbenchEnclosure}`}
      aria-labelledby="spotlight-heading"
    >
      <div className={styles.sectionHeader}>
        <div>
          <span className={styles.sectionEyebrow}>04 // COMPILER WORKBENCH SPOTLIGHT</span>
          <h2 id="spotlight-heading" className={styles.sectionTitle}>
            Language Translation, Optimization &amp; Backpatching
          </h2>
        </div>
        <span className={styles.sectionMeta}>CODEFLOW (12-PHASE) · THREEADDRGEN (BRANCHING)</span>
      </div>

      <div className={styles.compilerWorkbenchStack}>
        {COMPILER_SPOTLIGHT.map((item) => (
          <CompilerBay key={item.slug} project={item} />
        ))}
      </div>
    </section>
  );
};
