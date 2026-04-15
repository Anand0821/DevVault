import { useState } from 'react';
import styles from './InterviewTab.module.css';

export default function InterviewTab({ questions }) {
  const [open, setOpen] = useState(null);

  if (!questions || questions.length === 0) {
    return <p className={styles.empty}>No interview questions yet for this topic.</p>;
  }

  return (
    <div className={styles.list}>
      {questions.map((item, i) => (
        <div key={i} className={`${styles.card} ${open === i ? styles.expanded : ''}`}>
          <button className={styles.question} onClick={() => setOpen(open === i ? null : i)}>
            <span className={styles.qnum}>Q{i + 1}</span>
            <span className={styles.qtext}>{item.q}</span>
            <span className={styles.chevron}>{open === i ? '▲' : '▼'}</span>
          </button>
          {open === i && (
            <div className={styles.answer}>
              <div className={styles.answerLabel}>Answer</div>
              <p className={styles.answerText}>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
