import CodeBlock from './CodeBlock.jsx';
import CalloutBlock from './CalloutBlock.jsx';
import ImageBlock from './ImageBlock.jsx';
import { slugify } from '../utils/getSubtopics.js';
import styles from './NotesRenderer.module.css';

/** Inject id="slug" into every <h3> so sidebar anchor links can scroll to them */
function injectH3Ids(html) {
  return html.replace(/<h3([^>]*)>(.*?)<\/h3>/gi, (_match, attrs, inner) => {
    const text = inner.replace(/<[^>]*>/g, '').trim();
    const id = slugify(text);
    if (/\bid=/.test(attrs)) return `<h3${attrs}>${inner}</h3>`;
    return `<h3${attrs} id="${id}">${inner}</h3>`;
  });
}

export default function NotesRenderer({ notes }) {
  return (
    <div className={styles.notes}>
      {notes.map((node, i) => {
        if (node.t === 'text') {
          return (
            <div
              key={i}
              id={node.id}
              className={styles.prose}
              dangerouslySetInnerHTML={{ __html: injectH3Ids(node.html) }}
            />
          );
        }
        if (node.t === 'code') {
          const anchorId = node.id || (node.label ? `code-${slugify(node.label)}` : undefined);
          return (
            <div key={i} id={anchorId}>
              <CodeBlock
                label={node.label}
                lang={node.lang || 'javascript'}
                code={node.code}
              />
            </div>
          );
        }
        if (node.t === 'callout') {
          return (
            <div key={i} id={node.id}>
              <CalloutBlock
                kind={node.kind}
                title={node.title}
                body={node.body}
              />
            </div>
          );
        }
        if (node.t === 'image') {
          return (
            <ImageBlock
              key={i}
              src={node.src}
              alt={node.alt}
              caption={node.caption}
            />
          );
        }
        return null;
      })}
    </div>
  );
}
