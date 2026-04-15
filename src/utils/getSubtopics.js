export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Returns subtopics for sidebar navigation.
 * Priority: explicit subtopics in data > fallback (for backward compat)
 */
export function getSubtopics(topic) {
  if (topic.subtopics && topic.subtopics.length > 0) {
    return topic.subtopics.map(st => ({
      id: st.id,
      text: st.label
    }));
  }

  // Optional: keep minimal fallback only if you want backward compatibility during migration
  console.warn(`Topic ${topic.id} has no subtopics defined. Consider adding them.`);
  return [];
}
