import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { SystemsIntro } from '../components/systems/SystemsIntro';
import { FeaturedExhibition } from '../components/systems/FeaturedExhibition';
import { TechnicalSpotlight } from '../components/systems/TechnicalSpotlight';
import { SystemsFoundationSections } from '../components/systems/SystemsFoundationSections';
import styles from './SystemsPage.module.css';

export const SystemsPage: React.FC = () => {
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = introRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.85, ease: 'power3.out' },
      );
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.page}>
      <PersistentNav />
      <main className={styles.main}>
        <div ref={introRef}>
          <SystemsIntro />
        </div>
        <FeaturedExhibition />
        <TechnicalSpotlight />
        <SystemsFoundationSections />
      </main>
    </div>
  );
};
