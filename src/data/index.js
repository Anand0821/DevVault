import { jsTopics } from './js/index.js';
import { reactTopics } from './react/index.js';

export const sections = [
  {
    id: 'js',
    label: 'JavaScript',
    color: '#f7df1e',
    topics: jsTopics,
  },
  {
    id: 'react',
    label: 'React',
    color: '#61dafb',
    topics: reactTopics,
  },
];

// Flat list of all topics for search
export const allTopics = sections.flatMap(s =>
  s.topics.map(t => ({ ...t, section: s.id, sectionLabel: s.label }))
);
