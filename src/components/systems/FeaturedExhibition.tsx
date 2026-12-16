import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS } from '../../data/systemsData';
import styles from '../../pages/SystemsPage.module.css';

export const FeaturedExhibition: React.FC = () => {
  const [flagship, ...others] = FEATURED_PROJECTS;

  return (
    <section aria-labelledby="featured-work-heading">
      <div className={styles.sectionHeader}>
        <h2 id="featured-work-heading" className={styles.sectionTitle}>
          Featured Work
        </h2>
        <span className={styles.sectionMeta}>PRIMARY EXHIBITION // 05 CASE STUDIES</span>
      </div>

      {/* Flagship Presentation: Form-To-Flow */}
      <article className={styles.flagship}>
        <div className={styles.flagshipContent}>
          <div className={styles.metaRow}>
            <span>{flagship.index} // FLAGSHIP</span>
            <span className={styles.badgeCollab}>{flagship.collaboration}</span>
          </div>
          <h3 className={styles.projectTitle}>{flagship.title}</h3>
          <p className={styles.projectDesc}>{flagship.tagline}</p>
          <p className={styles.projectDesc}>
            <strong>Contribution:</strong> {flagship.roleSummary}
          </p>
          <ul className={styles.stackList}>
            {flagship.stack.map((tech) => (
              <li key={tech} className={styles.stackItem}>
                {tech}
              </li>
            ))}
          </ul>
          <Link to={`/systems/${flagship.slug}`} className={styles.caseLink}>
            Open Case Study →
          </Link>
        </div>

        {flagship.heroImage ? (
          <img
            src={flagship.heroImage}
            alt={`${flagship.title} application interface`}
            width={1440}
            height={900}
            loading="lazy"
            style={{
              width: '100%',
              height: 'auto',
              maxWidth: '100%',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              display: 'block',
            }}
          />
        ) : (
          <div className={styles.assetPlate} aria-label={`${flagship.title} visual placeholder`}>
            {flagship.assetPlaceholder}
          </div>
        )}
      </article>

      {/* Varied Asymmetric Arrangement for Remaining 4 Projects */}
      <div className={styles.asymmetricGrid}>
        {others.map((project, idx) => {
          const spanClass = idx === 0 || idx === 3 ? styles.cardWide : styles.cardNarrow;
          const badgeClass =
            project.collaboration === 'Collaborative' ? styles.badgeCollab : styles.badgeSolo;
          return (
            <article key={project.slug} className={`${styles.projectCard} ${spanClass}`}>
              <div className={styles.metaRow}>
                <span>{project.index}</span>
                <span className={badgeClass}>{project.collaboration}</span>
              </div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.tagline}</p>
              <p className={styles.projectDesc}>
                <strong>Contribution:</strong> {project.roleSummary}
              </p>
              <div className={styles.assetPlate} style={{ minHeight: '110px' }}>
                {project.assetPlaceholder}
              </div>
              <Link to={`/systems/${project.slug}`} className={styles.caseLink}>
                Open Case Study →
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};
