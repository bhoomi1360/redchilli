import styles from './SectionTitle.module.css';

export default function SectionTitle({ subtitle, title, titleHighlight, description }) {
  return (
    <div className={styles.sectionTitle}>
      {subtitle && (
        <p className={styles.subtitle}>
          <span className={styles.subtitleLine} />
          {subtitle}
          <span className={styles.subtitleLine} />
        </p>
      )}
      <h2 className={styles.title}>
        {title} {titleHighlight && <span className={styles.titleRed}>{titleHighlight}</span>}
      </h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
