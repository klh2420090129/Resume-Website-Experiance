import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import styles from './PersistentNav.module.css';

const MOBILE_MENU_ID = 'mobile-nav-drawer';

export const PersistentNav: React.FC = () => {
  const { pathname } = useLocation();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname === pathname;
  const [menuOrigin, setMenuOrigin] = useState('100% 0%');
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<'threshold' | 'systems' | 'perspectives' | 'resume', HTMLAnchorElement | null>>({
    threshold: null,
    systems: null,
    perspectives: null,
    resume: null,
  });
  const [indicator, setIndicator] = useState({ x: 0, scaleX: 0.4, ready: false });

  const activeRouteKey: 'threshold' | 'systems' | 'perspectives' | 'resume' =
    pathname.startsWith('/perspectives')
      ? 'perspectives'
      : pathname.startsWith('/resume')
        ? 'resume'
        : pathname.startsWith('/systems')
          ? 'systems'
          : 'threshold';

  const envTheme: 'threshold' | 'systems' | 'perspectives' = pathname.startsWith('/perspectives')
    ? 'perspectives'
    : pathname.startsWith('/systems') || pathname.startsWith('/resume')
      ? 'systems'
      : 'threshold';

  const syncIndicator = useCallback(() => {
    const activeEl = linkRefs.current[activeRouteKey];
    const groupEl = groupRef.current;
    if (!activeEl || !groupEl || groupEl.offsetParent === null) return;
    setIndicator({
      x: activeEl.offsetLeft,
      scaleX: activeEl.offsetWidth / 100,
      ready: true,
    });
  }, [activeRouteKey]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(syncIndicator);
    const fontsReady = document.fonts?.ready;
    if (fontsReady) {
      fontsReady.then(syncIndicator).catch(() => {});
    }
    window.addEventListener('resize', syncIndicator);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', syncIndicator);
    };
  }, [syncIndicator]);

  const updateOrigin = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    const nav = navRef.current;
    if (!trigger || !menu || !nav) return;

    const tRect = trigger.getBoundingClientRect();
    const nRect = nav.getBoundingClientRect();
    const unscaledLeft = nRect.left + menu.offsetLeft;
    const unscaledTop = nRect.top + menu.offsetTop;
    const ox = Math.round(tRect.left + tRect.width / 2 - unscaledLeft);
    const oy = Math.round(tRect.top + tRect.height / 2 - unscaledTop);
    setMenuOrigin(`${ox}px ${oy}px`);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpenPathname(null);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (navRef.current && !navRef.current.contains(target)) {
        setOpenPathname(null);
      }
    };

    const onResize = () => {
      if (window.innerWidth > 768) {
        setOpenPathname(null);
      } else {
        updateOrigin();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen, updateOrigin]);

  const toggleMenu = () => {
    updateOrigin();
    setOpenPathname((prev) => (prev === pathname ? null : pathname));
  };

  const closeMenuFromLink = () => {
    setOpenPathname(null);
  };

  return (
    <nav
      ref={navRef}
      className={styles.nav}
      data-env={envTheme}
      aria-label="Primary portfolio navigation"
    >
      <div className={styles.desktopRow}>
        <Link to="/" className={styles.brand} aria-label="R. Dwara — Return to Threshold">
          R. DWARA
        </Link>

        <div ref={groupRef} className={`${styles.group} ${styles.navLinksGroup}`}>
          <NavLink
            ref={(el) => {
              linkRefs.current.threshold = el;
            }}
            to="/"
            end
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
          >
            Threshold
          </NavLink>
          <NavLink
            ref={(el) => {
              linkRefs.current.systems = el;
            }}
            to="/systems"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
          >
            Systems
          </NavLink>
          <NavLink
            ref={(el) => {
              linkRefs.current.perspectives = el;
            }}
            to="/perspectives"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
          >
            Perspectives
          </NavLink>
          <NavLink
            ref={(el) => {
              linkRefs.current.resume = el;
            }}
            to="/resume"
            className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
          >
            Resume
          </NavLink>
          <span
            aria-hidden="true"
            className={styles.activeIndicator}
            style={{
              opacity: indicator.ready ? 1 : 0,
              transform: `translate3d(${indicator.x}px, 0, 0) scaleX(${indicator.scaleX})`,
            }}
          />
        </div>

        <div className={styles.group} aria-label="External profiles">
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
        </div>
      </div>

      {/* Mobile Origin-Aware Navigation */}
      <div className={styles.mobileBar}>
        <Link to="/" className={styles.mobileBrand} aria-label="R. Dwara — Return to Threshold">
          R. DWARA
        </Link>
        <button
          ref={triggerRef}
          type="button"
          className={styles.menuTrigger}
          aria-controls={MOBILE_MENU_ID}
          aria-expanded={menuOpen}
          onClick={toggleMenu}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <div
        id={MOBILE_MENU_ID}
        ref={menuRef}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        style={{ transformOrigin: menuOrigin }}
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
      >
        <NavLink
          to="/"
          end
          tabIndex={menuOpen ? 0 : -1}
          className={({ isActive }) =>
            `${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`
          }
          onClick={closeMenuFromLink}
        >
          Threshold
        </NavLink>
        <NavLink
          to="/systems"
          tabIndex={menuOpen ? 0 : -1}
          className={({ isActive }) =>
            `${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`
          }
          onClick={closeMenuFromLink}
        >
          Systems
        </NavLink>
        <NavLink
          to="/perspectives"
          tabIndex={menuOpen ? 0 : -1}
          className={({ isActive }) =>
            `${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`
          }
          onClick={closeMenuFromLink}
        >
          Perspectives
        </NavLink>
        <NavLink
          to="/resume"
          tabIndex={menuOpen ? 0 : -1}
          className={({ isActive }) =>
            `${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`
          }
          onClick={closeMenuFromLink}
        >
          Resume
        </NavLink>
        <a
          href="https://github.com/klh2420090129"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={menuOpen ? 0 : -1}
          className={styles.mobileItem}
          onClick={closeMenuFromLink}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ruchit-dwara-560210365/"
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={menuOpen ? 0 : -1}
          className={styles.mobileItem}
          onClick={closeMenuFromLink}
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
};
