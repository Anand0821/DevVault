import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import Fuse from 'fuse.js';
import { sections, allTopics } from '../data/index.js';
import { getSubtopics } from '../utils/getSubtopics.js';
import styles from './Sidebar.module.css';

export default function Sidebar({ onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const { lang: activeLang, topicId: activeTopicId } = useParams();
  
  
  const fuse = useRef(
    new Fuse(allTopics, {
      keys: ['title', 'desc'],
      threshold: 0.35,
    })
  );

  useEffect(() => {
    if (query.trim()) {
      setResults(fuse.current.search(query).map(r => r.item));
    } else {
      setResults([]);
    }
  }, [query]);

  function goTo(section, id) {
    navigate(`/${section}/${id}`);
    setQuery('');
    if (onClose) onClose();
  }

  function scrollToAnchor(id) {
    // Small timeout lets React finish any route transitions first
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    if (onClose) onClose();
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoMark}>{'<>'}</span>
        <span className={styles.logoText}>DevVault</span>
      </div>

      <div className={styles.searchWrap}>
        <input
          ref={inputRef}
          className={styles.search}
          placeholder="Search topics..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {query && (
          <button className={styles.clearSearch} onClick={() => setQuery('')}>✕</button>
        )}
      </div>

      {results.length > 0 && (
        <div className={styles.searchResults}>
          {results.map(t => (
            <button key={t.id} className={styles.searchItem} onClick={() => goTo(t.section, t.id)}>
              <span className={styles.searchSection}>{t.sectionLabel}</span>
              <span className={styles.searchTitle}>{t.title}</span>
            </button>
          ))}
        </div>
      )}

      {!query && sections.map(section => (
        <div key={section.id} className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionDot} style={{ background: section.color }} />
            {section.label}
          </div>
          <nav className={styles.nav}>
            {section.topics.map(topic => {
              const isActive = activeLang === section.id && activeTopicId === topic.id;
              const subtopics = isActive ? getSubtopics(topic) : [];

              return (
                <div key={topic.id}>
                  <NavLink
                    to={`/${section.id}/${topic.id}`}
                    className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ''}`
                    }
                    onClick={onClose}
                  >
                    <span className={styles.linkIcon}>›</span>
                    <span className={styles.linkTitle}>{topic.title}</span>
                    <span className={styles.linkDesc}>{topic.desc}</span>
                  </NavLink>

                  {isActive && subtopics.length > 0 && (
                    <div className={styles.subtopics}>
                      {subtopics.map(sub => (
                        <button
                          key={sub.id}
                          className={styles.subtopicLink}
                          onClick={() => scrollToAnchor(sub.id)}
                        >
                          <span className={styles.subtopicDot} />
                          <span className={styles.subtopicText}>{sub.text}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      ))}

      <div className={styles.addHint}>
        <p>Add a new topic by creating a file in<br /><code>src/data/js/</code> or <code>src/data/react/</code></p>
      </div>
    </aside>
  );
}
