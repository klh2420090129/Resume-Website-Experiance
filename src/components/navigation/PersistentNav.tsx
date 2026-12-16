import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './PersistentNav.module.css';

export const PersistentNav: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState('100% 0%');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updateOrigin = () => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu) return;
    const tRect = trigger.getBoundingClientRect();
    const mRect = menu.getBoundingClientRect();
    const ox = Math.round(tRect.left + tRect.width / 2 - mRect.left);
    const oy = Math.round(tRect.top + tRect.height / 2 - mRect.top);
    setMenuOrigin(`${ox}px ${oy}px`);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', updateOrigin);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', updateOrigin);
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    updateOrigin();
    setMenuOpen((o) => !o);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <nav className={styles.nav} aria-label="Primary portfolio navigation">
      <div className={styles.group}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
        >
          Threshold
        </NavLink>
        <NavLink
          to="/systems"
          className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
        >
          Systems
        </NavLink>
        <NavLink
          to="/perspectives"
          className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
        >
          Perspectives
        </NavLink>
        <NavLink
          to="/resume"
          className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
        >
          Resume
        </NavLink>
      </div>

      <div className={styles.group} aria-label="External profiles and contact">
        <a
          href="https://github.com/klh2420090129"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.external}
          aria-label="GitHub profile"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ruchit-dwara-560210365/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.external}
          aria-label="LinkedIn profile"
        >
          LinkedIn
        </a>
        <span
          className={styles.external}
          aria-disabled="true"
          title="Contact destination pending"
          style={{ opacity: 0.45, cursor: 'default' }}
        >
          Contact (Pending)
        </span>
      </div>

      {/* Mobile Origin-Aware Navigation */}
      <div className={styles.mobileBar}>
        <span className={styles.mobileBrand}>RUCHIT DWARA</span>
        <button
          ref={triggerRef}
          type="button"
          className={styles.menuTrigger}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={toggleMenu}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        ref={menuRef}
        role="menu"
        aria-hidden={!menuOpen}
        style={{ transformOrigin: menuOrigin }}
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
      >
        <NavLink to="/" end className={styles.mobileItem} onClick={closeMenu}>
          Threshold
        </NavLink>
        <NavLink to="/systems" className={styles.mobileItem} onClick={closeMenu}>
          Systems
        </NavLink>
        <NavLink to="/perspectives" className={styles.mobileItem} onClick={closeMenu}>
          Perspectives
        </NavLink>
        <NavLink to="/resume" className={styles.mobileItem} onClick={closeMenu}>
          Resume
        </NavLink>
        <a
          href="https://github.com/klh2420090129"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileItem}
          onClick={closeMenu}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ruchit-dwara-560210365/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileItem}
          onClick={closeMenu}
        >
          LinkedIn
        </a>
        <span className={styles.mobileItem} aria-disabled="true" style={{ opacity: 0.45 }}>
          Contact (Pending)
        </span>
      </div>
    </nav>
  );
};
