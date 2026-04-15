import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './TrapsTab.module.css';

const tagColors = {
  'output':       { bg: '#1f1500', border: '#f59e0b', text: '#fcd34d', label: 'Output trap' },
  'pitfall':      { bg: '#1f0808', border: '#ef4444', text: '#fca5a5', label: 'Pitfall' },
  'warning':      { bg: '#0d2137', border: '#3b82f6', text: '#93c5fd', label: 'Watch out' },
  'infinite-loop':{ bg: '#1f0808', border: '#f87171', text: '#fca5a5', label: 'Infinite loop' },
};

export default function TrapsTab({ traps }) {
  if (!traps || traps.length === 0) {
    return <p className={styles.empty}>No traps catalogued yet for this topic.</p>;
  }

  return (
    <div className={styles.list}>
      {traps.map((trap, i) => {
        const colors = tagColors[trap.tag] || tagColors['pitfall'];
        return (
          <div key={i} className={styles.card} style={{ borderColor: colors.border + '55' }}>
            <div className={styles.header} style={{ background: colors.bg }}>
              <span className={styles.tag} style={{ color: colors.text, borderColor: colors.border + '88', background: colors.border + '18' }}>
                {colors.label}
              </span>
              <span className={styles.label}>{trap.label}</span>
            </div>

            <div className={styles.codeWrap}>
              <div className={styles.codeLabel}>Code</div>
              <SyntaxHighlighter
                language="javascript"
                style={vscDarkPlus}
                customStyle={{ margin: 0, borderRadius: 0, fontSize: '13px', padding: '14px 16px', background: '#1e1e2e' }}
                codeTagProps={{ style: { fontFamily: "'JetBrains Mono', monospace" } }}
              >
                {trap.code}
              </SyntaxHighlighter>
            </div>

            <div className={styles.explanation}>
              <div className={styles.explLabel}>Explanation</div>
              <pre className={styles.explText}>{trap.explanation}</pre>
            </div>
          </div>
        );
      })}
    </div>
  );
}
