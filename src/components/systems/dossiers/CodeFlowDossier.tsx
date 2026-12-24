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
  { id: 'overview', code: '01', label: 'Compiler Premise' },
  { id: 'frontends', code: '02', label: 'MiniLang & 5 Adapters' },
  { id: 'pipeline', code: '03', label: '12-Phase Walker' },
  { id: 'cfg', code: '04', label: 'Basic Blocks & CFG' },
  { id: 'optimizer', code: '05', label: 'Optimizer Diff (-42.86%)' },
  { id: 'vm', code: '06', label: 'Custom Stack VM' },
  { id: 'validation', code: '07', label: '328 Pytest Suite' },
  { id: 'boundaries', code: '08', label: 'Scope & 894px Overflow' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'cf-cfg',
    plateCode: 'PLATE 01',
    title: 'Loops (While) CFG Inspector (Blocks: 4, Edges: 4)',
    src: assetUrl('assets/systems/codeflow-cfg.webp'),
    alt: 'CodeFlow Web IDE rendering Loops While execution output 0 through 4 and a 4-block Control Flow Graph',
    caption:
      'Loops (While) preset showing execution trace (0..4), 8 consolidated Web IDE header pills, and CFG Inspector (Blocks: 4, Edges: 4).',
    width: 1440,
    height: 900,
  },
  {
    id: 'cf-opt',
    plateCode: 'PLATE 02',
    title: 'Arithmetic Operations Optimizer Diff (7 -> 4 TAC, -42.86%)',
    src: assetUrl('assets/systems/codeflow-optimizer.webp'),
    alt: 'CodeFlow Optimized TAC Inspector showing reduction from 7 to 4 instructions (-42.86%) with step explanations',
    caption:
      'Arithmetic Operations preset: Constant Propagation and Folding shrink TAC from 7 instructions to 4 (-42.86% in this example) with OptimizationStep trace logs.',
    width: 1440,
    height: 900,
  },
  {
    id: 'cf-vm',
    plateCode: 'PLATE 03',
    title: 'Custom Stack VM Bytecode & Frame Execution (Zero eval())',
    src: assetUrl('assets/systems/codeflow-vm.webp'),
    alt: 'CodeFlow VM Inspector displaying instruction pointer, stack bytecode opcodes, operand stack, and scoped memory',
    caption:
      'Custom Stack VirtualMachine executing PUSH/LOAD/STORE/JMP bytecode step by step without calling Python eval().',
    width: 1440,
    height: 900,
  },
];

interface PhaseSpec {
  code: string;
  title: string;
  module: string;
  input: string;
  output: string;
}

const TWELVE_PHASES: PhaseSpec[] = [
  {
    code: '01',
    title: 'Lexer',
    module: 'compiler/lexer.py',
    input: 'Raw source string (MiniLang or lowered adapter text)',
    output: 'Indexed token stream with line/column coordinates',
  },
  {
    code: '02',
    title: 'LL(1) Parser',
    module: 'compiler/parser.py',
    input: 'Token stream',
    output: 'Recursive-descent parse structure without external parser generators',
  },
  {
    code: '03',
    title: 'Typed AST',
    module: 'compiler/ast_nodes',
    input: 'Recursive-descent parse structure',
    output: 'Canonical CodeFlow typed AST shared across all frontends',
  },
  {
    code: '04',
    title: 'Semantic & Symbol Table',
    module: 'compiler/analyzer.py + symbol_table.py',
    input: 'Canonical Typed AST',
    output: 'Validated lexical scope stack, types, and binding table',
  },
  {
    code: '05',
    title: 'TAC Generation',
    module: 'compiler/tac.py',
    input: 'Type-checked AST',
    output: 'Flat Assignment, Binary, Unary, Label, Goto, ConditionalJump, Print IR',
  },
  {
    code: '06',
    title: 'Basic Blocks',
    module: 'compiler/basic_blocks.py',
    input: 'Sequential TAC instruction list',
    output: 'Leader-partitioned straight-line BasicBlock groups',
  },
  {
    code: '07',
    title: 'Control Flow Graph',
    module: 'compiler/cfg.py',
    input: 'Partitioned BasicBlocks',
    output: 'Directed CFGEdges typed as jump, true, false, or fallthrough',
  },
  {
    code: '08',
    title: 'Multi-Pass Optimizer',
    module: 'compiler/optimizer.py',
    input: 'Unoptimized TAC & CFG blocks',
    output: 'Transformed TAC after Prop, Folding, Algebraic Simp, and DCE passes',
  },
  {
    code: '09',
    title: 'Explanation Trace',
    module: 'compiler/optimizer.py (OptimizationStep)',
    input: 'Every rewrite applied by Pass 08',
    output: 'Ordered OptimizationStep rationale records for each instruction delta',
  },
  {
    code: '10',
    title: 'Stack Bytecode',
    module: 'compiler/codegen.py',
    input: 'Optimized TAC sequence',
    output: 'PUSH, LOAD, STORE, JMP, JMP_IF_FALSE, JMP_IF_TRUE, PRINT, HALT instructions',
  },
  {
    code: '11',
    title: 'Custom Stack VM',
    module: 'compiler/virtual_machine.py',
    input: 'Emitted stack bytecode',
    output: 'Isolated interpreter execution (strictly zero Python eval() calls)',
  },
  {
    code: '12',
    title: 'Execution Trace',
    module: 'compiler/pipeline.py (compile_source)',
    input: 'execute=True, trace=True frame snapshots',
    output: 'Instruction pointer, operand stack, memory frames, and stdout transcript',
  },
];

const FRONTEND_LAYERS = [
  {
    layer: 'MiniLang Core (Primary)',
    module: 'compiler/lexer.py + parser.py',
    role: 'Canonical language target driving every analysis, CFG, optimizer, bytecode, and Stack VM pass.',
  },
  {
    layer: 'Python Subset Adapter',
    module: 'frontends/python',
    role: 'Lowers constrained Python syntax subset directly into canonical MiniLang AST nodes.',
  },
  {
    layer: 'C Subset Adapter',
    module: 'frontends/c',
    role: 'Maps restricted procedural C statements into shared CodeFlow AST structures.',
  },
  {
    layer: 'C++ Subset Adapter',
    module: 'frontends/cpp',
    role: 'Adapts core C++ teaching subset expressions/loops without duplicating backend IR passes.',
  },
  {
    layer: 'Java Subset Adapter',
    module: 'frontends/java',
    role: 'Translates introductory Java control flow and assignments into shared MiniLang AST.',
  },
  {
    layer: 'JavaScript Subset Adapter',
    module: 'frontends/javascript',
    role: 'Parses restricted JS statements cleanly onto the same 12-phase backend pipeline.',
  },
];

export const CodeFlowDossier: React.FC<{
  project: CompilerProject;
  availableDepths: DepthLevel[];
  activeDepth: DepthLevel;
  onChangeDepth: (depth: DepthLevel) => void;
  prevDossier?: ContinuityNeighbor;
  nextDossier?: ContinuityNeighbor;
}> = ({ project, availableDepths, activeDepth, onChangeDepth, prevDossier, nextDossier }) => {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhase = TWELVE_PHASES[selectedPhaseIdx];

  const openExhibit = (id: string) => {
    const idx = EXHIBITS.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <>
      <DossierReadingShell
        project={project}
        classification="12-PHASE COMPILER & CUSTOM STACK VM"
        problemStatement="Expose every internal compiler data structure—from raw tokens and typed ASTs through Basic Blocks, Control Flow Graphs, explained optimizations, and VM stack frames—without relying on black-box parser generators or Python eval()."
        developmentContext="Verified 100% solo engineering build (6/6 Git commits) implemented in Python 3.12 with Flask /api/compile endpoints and 328 passing automated pytest checks."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // OBSERVABLE COMPILATION</span>
            <h2 className={styles.chapterTitle}>Sequential Glass-Box Compiler Observatory</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
        </section>

        <section id="frontends" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // CANONICAL AST CONVERGENCE</span>
            <h2 className={styles.chapterTitle}>MiniLang Core vs. Five Experimental Subset Adapters</h2>
          </header>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Frontend Language Target</th>
                  <th scope="col">Adapter Module</th>
                  <th scope="col">Lowering Boundary</th>
                </tr>
              </thead>
              <tbody>
                {FRONTEND_LAYERS.map((item) => (
                  <tr key={item.layer}>
                    <td className={styles.specTableMono}>{item.layer}</td>
                    <td>
                      <code>{item.module}</code>
                    </td>
                    <td>{item.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="pipeline" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // INTERACTIVE 12-PHASE WALKTHROUGH</span>
            <h2 className={styles.chapterTitle}>
              Inspecting Every Backend Pass (vs. 8 Consolidated IDE Badges)
            </h2>
          </header>
          <div className={styles.proseColumn}>
            <p className={styles.proseSecondary}>
              Select any of the 12 backend phases orchestrated by{' '}
              <code>compile_source(source, execute, trace, language)</code> below. Note that the
              Web IDE header consolidates these 12 sequential backend passes into 8 UI stage badges
              for visual density.
            </p>
          </div>

          <div className={styles.interactiveRail} role="tablist" aria-label="CodeFlow 12 compiler phases">
            {TWELVE_PHASES.map((phase, idx) => {
              const active = idx === selectedPhaseIdx;
              return (
                <button
                  key={phase.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPhaseIdx(idx)}
                  className={`${styles.phaseBtn} ${active ? styles.phaseBtnActive : ''}`}
                >
                  {phase.code} {phase.title}
                </button>
              );
            })}
          </div>

          <div
            key={activePhase.code}
            className={`${styles.phaseInspectorBox} ${styles.depthTransition}`}
            role="tabpanel"
            aria-label={`Phase ${activePhase.code} inspector`}
          >
            <div className={styles.inspectorField}>
              <span className={styles.contextLabel}>BACKEND MODULE</span>
              <p className={styles.contextValue}>
                <code>{activePhase.module}</code>
              </p>
            </div>
            <div className={styles.inspectorField}>
              <span className={styles.contextLabel}>PHASE INPUT</span>
              <p className={styles.contextValue}>{activePhase.input}</p>
            </div>
            <div className={styles.inspectorField}>
              <span className={styles.contextLabel}>EMITTED ARTIFACT</span>
              <p className={styles.contextValue}>{activePhase.output}</p>
            </div>
          </div>

          <figure className={styles.wideStage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>
                SCHEMATIC // SEQUENTIAL 12-STAGE PIPELINE TO CUSTOM STACK VM
              </span>
            </div>
            <div className={styles.scrollableDiagramWrap}>
              <SystemsSchematic schematic="codeflow" />
            </div>
          </figure>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
        </section>

        <section id="cfg" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // CONTROL-FLOW DECOMPOSITION</span>
            <h2 className={styles.chapterTitle}>Leader Partitioning &amp; Loops (While) 4-Block CFG</h2>
          </header>
          <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} />
        </section>

        <section id="optimizer" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // EXPLAINED OPTIMIZATION TRACE</span>
            <h2 className={styles.chapterTitle}>
              Arithmetic Operations Preset: 7 -&gt; 4 Instructions (-42.86%)
            </h2>
          </header>
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Metric / Surface</th>
                  <th scope="col">Observed Output (Arithmetic Operations Preset)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.specTableMono}>Input Fixture</td>
                  <td>
                    <code>let a = 15.5; let b = 4.5; let result = (a + b) * 10 / 2; print(result);</code>
                  </td>
                </tr>
                <tr>
                  <td className={styles.specTableMono}>Instruction Count</td>
                  <td>
                    7 TAC instructions before passes -&gt; 4 TAC instructions after (<code>-3</code>{' '}
                    removed, <code>-42.86%</code> reduction in this preset)
                  </td>
                </tr>
                <tr>
                  <td className={styles.specTableMono}>Optimization Trace</td>
                  <td>
                    <code>12</code> ordered <code>OptimizationStep</code> logs spanning Constant
                    Propagation, Constant Folding, Algebraic Simplification, and Dead Code
                    Elimination
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={styles.proseColumn}>
            <p className={styles.proseSecondary}>
              The quantitative figure <code>-42.86%</code> (reducing 7 instructions down to 4)
              belongs specifically to the verified <code>Arithmetic Operations</code> preset shown
              in Plate 02 below; arbitrary user programs vary according to foldable constants and
              dead branches.
            </p>
          </div>
          <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} priorityHigh />
        </section>

        <section id="vm" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // DETERMINISTIC INTERPRETER</span>
            <h2 className={styles.chapterTitle}>Custom Stack VirtualMachine (Zero Python eval())</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[2]} onInspect={openExhibit} />
        </section>

        <section id="validation" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // AUTOMATED REGRESSION PROOF</span>
            <h2 className={styles.chapterTitle}>328 Passing Tests in 1.75s Across Pipeline &amp; Adapters</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 08 // OBSERVED LIMITS &amp; RESPONSIVE NOTE</span>
            <h2 className={styles.chapterTitle}>Educational Subset Scope &amp; 894 px IDE Viewport Disclosure</h2>
          </header>
          <DepthProse
            entry={project.sections.reflections}
            activeDepth={activeDepth}
            showDepthIndicator={false}
          />
          <BoundaryNotice title="SUBSET GRAMMAR & MOBILE VIEWPORT DISCLOSURES" items={project.limitations} />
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
