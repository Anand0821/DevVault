import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopicPage from './pages/TopicPage.jsx';
import styles from './App.module.css';

function LayoutWithSidebar({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  return (
    <div className={styles.layout}>
      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setSidebarOpen(o => !o)}
        aria-label="Toggle sidebar"
      >
        <span /><span /><span />
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}

      <div className={`${styles.sidebarWrap} ${sidebarOpen ? styles.sidebarVisible : ''}`}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/js/closures" replace />} />
      <Route path="/:lang/:topicId" element={
        <LayoutWithSidebar>
          <TopicPage />
        </LayoutWithSidebar>
      } />
      <Route path="*" element={<Navigate to="/js/closures" replace />} />
    </Routes>
  );
}
