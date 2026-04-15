import styles from './CalloutBlock.module.css';

const icons = {
  tip:    '💡',
  warn:   '⚠️',
  danger: '🚨',
};

export default function CalloutBlock({ kind = 'tip', title, body }) {
  return (
    <div className={`${styles.callout} ${styles[kind]}`}>
      <div className={styles.title}>
        <span className={styles.icon}>{icons[kind]}</span>
        {title}
      </div>
      <p className={styles.body}>{body}</p>
    </div>
  );
}
