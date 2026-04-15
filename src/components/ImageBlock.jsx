import styles from './ImageBlock.module.css';

export default function ImageBlock({ src, alt = '', caption }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.imgWrap}>
        <img
          src={src}
          alt={alt}
          className={styles.img}
          loading="lazy"
          onError={e => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className={styles.fallback} style={{ display: 'none' }}>
          <span className={styles.fallbackIcon}>🖼️</span>
          <span className={styles.fallbackText}>Image not found: <code>{src}</code></span>
        </div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
