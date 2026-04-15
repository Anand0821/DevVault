import { useParams, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { sections } from '../data/index.js';
import NotesRenderer from '../components/NotesRenderer.jsx';
import InterviewTab from '../components/InterviewTab.jsx';
import TrapsTab from '../components/TrapsTab.jsx';
import styles from './TopicPage.module.css';

const TABS = [
  { id: 'notes',     label: 'Notes',            icon: '📖' },
  { id: 'interview', label: 'Interview Q&A',     icon: '🎯' },
  { id: 'traps',     label: 'Tricky Traps',      icon: '🪤' },
];

export default function TopicPage() {
  const { lang, topicId } = useParams();
  const [tab, setTab] = useState('notes');

  const section = sections.find(s => s.id === lang);
  if (!section) return <Navigate to="/js/closures" replace />;

  const topic = section.topics.find(t => t.id === topicId);
  if (!topic) return <Navigate to={`/js/closures`} replace />;

  const sectionColor = section.color;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.breadcrumb}>
          <span className={styles.sectionPill} style={{ color: sectionColor, borderColor: sectionColor + '44', background: sectionColor + '10' }}>
            {section.label}
          </span>
          <span className={styles.sep}>›</span>
          <span className={styles.topicName}>{topic.title}</span>
        </div>
        <p className={styles.desc}>{topic.desc}</p>

        <div className={styles.tabBar}>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`${styles.tab} ${tab === t.id ? styles.activeTab : ''}`}
              onClick={() => setTab(t.id)}
            >
              <span className={styles.tabIcon}>{t.icon}</span>
              {t.label}
              {t.id === 'interview' && topic.interview?.length > 0 && (
                <span className={styles.badge}>{topic.interview.length}</span>
              )}
              {t.id === 'traps' && topic.traps?.length > 0 && (
                <span className={styles.badge} style={{ background: '#f59e0b22', color: '#fcd34d', borderColor: '#f59e0b44' }}>
                  {topic.traps.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.body}>
        {tab === 'notes'     && <NotesRenderer notes={topic.notes} />}
        {tab === 'interview' && <InterviewTab questions={topic.interview} />}
        {tab === 'traps'     && <TrapsTab traps={topic.traps} />}
      </div>
    </div>
  );
}
