import React, { useState } from 'react';
import type { CompilerProject, DepthLevel } from '../../../data/systemsData';
import styles from '../../../pages/CaseStudyPage.module.css';
import { SystemsSchematic } from '../SystemsSchematics';
import { assetUrl } from '../../../utils/assetUrl';
import {
  BoundaryNotice,
  DepthProse,
  DossierReadingShell,
  EvidencePlate,
  SystemsLightbox,
  type ContinuityNeighbor,
  type DossierChapterDef,
  type DossierExhibitItem,
} from './ReadingRoomPrimitives';

const CHAPTERS: DossierChapterDef[] = [
  { id: 'overview', code: '01', label: 'Stdlib Premise' },
  { id: 'topology', code: '02', label: 'Branching Topology' },
  { id: 'ast', code: '03', label: 'Parsed AST' },
  { id: 'parallel', code: '04', label: 'Postfix || SDT' },
  { id: 'tac', code: '05', label: 'TAC Quadruples' },
  { id: 'backpatching', code: '06', label: 'Backpatching Engine' },
  { id: 'boundaries', code: '07', label: 'Suite & Subset Limits' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'tag-ast',
    plateCode: 'PLATE 01',
    title: 'Parsed AST Tree (04_boolean_short_circuit.c)',
    src: assetUrl('assets/systems/threeaddrgen-ast.webp'),
    alt: 'ThreeAddrGen lab showing parsed Abstract Syntax Tree for 04_boolean_short_circuit.c',
    caption:
      '04_boolean_short_circuit.c parsed into an Abstract Syntax Tree before branching into parallel Postfix and SDT attribute passes.',
    width: 1440,
    height: 900,
  },
  {
    id: 'tag-tac',
    plateCode: 'PLATE 02',
    title: 'Contiguous 0-Based TAC Quadruples (13 Instructions)',
    src: assetUrl('assets/systems/threeaddrgen-tac.webp'),
    alt: 'ThreeAddrGen TAC panel displaying 13 color-coded instructions from index (0) through (12) halt',
    caption:
      '13 contiguous Three-Address Code quadruples ((0) through (12) halt) with resolved boolean short-circuit jump targets.',
    width: 1440,
    height: 900,
  },
  {
    id: 'tag-backpatch',
    plateCode: 'PLATE 03',
    title: '16-Row Chronological Backpatching Log',
    src: assetUrl('assets/systems/threeaddrgen-backpatch.webp'),
    alt: 'ThreeAddrGen Backpatching Log showing 16 chronological makelist, merge, and backpatch trace steps',
    caption:
      'Chronological 16-row execution trace capturing makelist(i), merge(p1, p2), and forward-target backpatch(p, target) mutations.',
    width: 1440,
    height: 900,
  },
];

const PARALLEL_PASSES = [
  {
    branch: 'Branch A // 03a PostfixGenerator',
    attributes: 'Reverse Polish Notation (RPN)',
    semantics: 'Consumes shared Parser AST nodes to emit linear postfix operator streams independently of control-flow jumping.',
  },
  {
    branch: 'Branch B // 03b SDTAnnotator (Synthesized)',
    attributes: 'E.addr · E.type · E.code',
    semantics: 'Propagates bottom-up temporary addresses, expression types, and generated code sequences across subtrees.',
  },
  {
    branch: 'Branch B // 03b SDTAnnotator (Inherited)',
    attributes: 'expected_type · scope_level',
    semantics: 'Enforces top-down lexical scoping and permits int-to-float widening while raising SemanticError on invalid narrowing.',
  },
];

const BACKPATCH_PRIMITIVES = [
  {
    code: 'OP 01',
    title: 'makelist(i)',
    detail: 'Creates a singleton unresolved list containing quadruple index i for pending boolean or conditional jump slots.',
  },
  {
    code: 'OP 02',
    title: 'merge(p1, p2)',
    detail: 'Concatenates unresolved jump index lists across compound &&, ||, if-else, and while BoolResult exits.',
  },
  {
    code: 'OP 03',
    title: 'backpatch(p, target)',
    detail: 'Mutates unresolved target_label slots inside emitted Quadruple instances once target instruction index is known.',
  },
];

export const ThreeAddrGenDossier: React.FC<{
  project: CompilerProject;
  availableDepths: DepthLevel[];
  activeDepth: DepthLevel;
  onChangeDepth: (depth: DepthLevel) => void;
  prevDossier?: ContinuityNeighbor;
  nextDossier?: ContinuityNeighbor;
}> = ({ project, availableDepths, activeDepth, onChangeDepth, prevDossier, nextDossier }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openExhibit = (id: string) => {
    const idx = EXHIBITS.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <>
      <DossierReadingShell
        project={project}
        classification="BRANCHING SDT & BACKPATCHING ENGINE"
        problemStatement="Model textbook Syntax-Directed Translation (synthesized and inherited attributes) alongside boolean short-circuit jump resolution without introducing external parser dependencies."
        developmentContext="Hackathon build (PS-06) with commits recorded under 'CD Hackathon Team' on klh2420090129/CD-Hackathon; attribution is kept strictly neutral in pure Python 3.12 stdlib."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // ZERO-DEPENDENCY ARCHITECTURE</span>
            <h2 className={styles.chapterTitle}>Pure Python 3.12 Stdlib Compiler &amp; HTTP Server</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
        </section>

        <section id="topology" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // NON-LINEAR FORK &amp; CONVERGE</span>
            <h2 className={styles.chapterTitle}>
              Branching Postfix + SDT Topology (Distinct From Linear Pipelines)
            </h2>
          </header>
          <figure className={styles.wideStage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>
                SCHEMATIC // LEXER -&gt; PARSER/AST -&gt; [POSTFIX || SDT] -&gt; TAC + BACKPATCH LOOP
              </span>
            </div>
            <div className={styles.scrollableDiagramWrap}>
              <SystemsSchematic schematic="threeaddrgen" />
            </div>
            <figcaption className={styles.stageCaption}>
              Parser/AST forks cleanly into parallel Postfix (RPN) and SDTAnnotator consumers before
              converging into TACGenerator and BackpatchEngine with a live forward-jump resolution arc.
            </figcaption>
          </figure>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
        </section>

        <section id="ast" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // SHARED SYNTAX TREE</span>
            <h2 className={styles.chapterTitle}>Recursive-Descent AST Construction</h2>
          </header>
          <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} />
        </section>

        <section id="parallel" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // PARALLEL AST CONSUMERS</span>
            <h2 className={styles.chapterTitle}>RPN Lowering vs. Synthesized &amp; Inherited SDT Attributes</h2>
          </header>
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Parallel Consumer</th>
                  <th scope="col">Attribute / Output</th>
                  <th scope="col">Verified Semantic Responsibility</th>
                </tr>
              </thead>
              <tbody>
                {PARALLEL_PASSES.map((row) => (
                  <tr key={row.branch + row.attributes}>
                    <td className={styles.specTableMono}>{row.branch}</td>
                    <td>
                      <code>{row.attributes}</code>
                    </td>
                    <td>{row.semantics}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
        </section>

        <section id="tac" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // SHORT-CIRCUIT IR LOWERING</span>
            <h2 className={styles.chapterTitle}>13 Contiguous Quadruples for 04_boolean_short_circuit.c</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} priorityHigh />
        </section>

        <section id="backpatching" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // DRAGON BOOK JUMP RESOLUTION</span>
            <h2 className={styles.chapterTitle}>makelist, merge &amp; backpatch Chronological Execution Log</h2>
          </header>
          <ol className={styles.sequenceStrip} aria-label="Backpatching feedback operations">
            {BACKPATCH_PRIMITIVES.map((op) => (
              <li key={op.code} className={styles.sequenceNode}>
                <span className={styles.sequenceStepCode}>{op.code}</span>
                <h3 className={styles.sequenceTitle}>{op.title}</h3>
                <p className={styles.sequenceDetail}>{op.detail}</p>
              </li>
            ))}
          </ol>
          <EvidencePlate exhibit={EXHIBITS[2]} onInspect={openExhibit} />
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // 65 PYTEST CHECKS &amp; SUBSET LIMITS</span>
            <h2 className={styles.chapterTitle}>Verified Grammar Coverage, Reflections &amp; Mobile Width Note</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
          <DepthProse
            entry={project.sections.reflections}
            activeDepth={activeDepth}
            showDepthIndicator={false}
          />
          <BoundaryNotice title="SUBSET GRAMMAR & VIEWPORT BOUNDARIES" items={project.limitations} />
        </section>
      </DossierReadingShell>

      <SystemsLightbox
        exhibits={EXHIBITS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
};
