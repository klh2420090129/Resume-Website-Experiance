import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '../../pages/ThresholdPage.module.css';

interface GuidedJourneyProps {
  open: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    index: '01 / 03',
    title: 'The Threshold',
    body: 'This opening space is an orientation point. You can move at your own pace or skip directly to either environment.',
  },
  {
    index: '02 / 03',
    title: 'Systems',
    body: 'The professional world: software architecture, engineering projects, technical capabilities, and resume access.',
  },
  {
    index: '03 / 03',
    title: 'Perspectives',
    body: 'The curated personal world: ideas, observations, visual fragments, and the influences behind the work.',
  },
];

const GuidedJourneyDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const exitedViaNavigationRef = useRef(false);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialog) {
        const items = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (!exitedViaNavigationRef.current) {
        previousFocusRef.current?.focus();
      }
    };
  }, [onClose]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const handleNavigateExit = () => {
    exitedViaNavigationRef.current = true;
    onClose();
  };

  return (
    <div
      className={styles.journeyBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="guided-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className={styles.journeyCard}>
        <div className={styles.journeyProgressTrack} aria-hidden="true">
          {STEPS.map((item, idx) => (
            <span
              key={item.index}
              className={`${styles.journeyProgressSegment} ${
                idx <= step ? styles.journeyProgressActive : ''
              }`}
            />
          ))}
        </div>

        <div className={styles.journeyTop}>
          <span className={styles.journeyIndex}>{current.index}</span>
          <button type="button" className={styles.journeySkip} onClick={onClose}>
            Skip (Esc)
          </button>
        </div>

        <div key={current.index} className={styles.journeyStepBody}>
          <h2 id="guided-title" className={styles.journeyTitle}>
            {current.title}
          </h2>
          <p className={styles.journeyBody}>{current.body}</p>
        </div>

        <div className={styles.journeyFooter}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </button>

          <div className={styles.journeyActionsGroup}>
            {step === 1 && (
              <>
                <Link to="/systems" className={styles.btnSecondary} onClick={handleNavigateExit}>
                  Enter Systems
                </Link>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  onClick={() => setStep((s) => s + 1)}
                >
                  Continue
                </button>
              </>
            )}

            {step === 0 && (
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => setStep((s) => s + 1)}
              >
                Continue
              </button>
            )}

            {isLast && (
              <>
                <Link to="/systems" className={styles.btnSecondary} onClick={handleNavigateExit}>
                  Enter Systems
                </Link>
                <Link
                  to="/perspectives"
                  className={styles.btnPrimary}
                  onClick={handleNavigateExit}
                >
                  Enter Perspectives
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const GuidedJourney: React.FC<GuidedJourneyProps> = ({ open, onClose }) => {
  if (!open) return null;
  return <GuidedJourneyDialog onClose={onClose} />;
};
