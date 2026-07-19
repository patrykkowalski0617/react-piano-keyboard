import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';

import { Piano } from './index';

import '../theme.css';

function Demo() {
  const [activeNoteIds, setActiveNoteIds] = useState<string[]>([
    // "C-4",
    // "E-4",
    // "G-4",
  ]);

  const toggle = (noteId: string) =>
    setActiveNoteIds((current) =>
      current.includes(noteId)
        ? current.filter((id) => id !== noteId)
        : [...current, noteId],
    );

  return (
    <div style={{ padding: 40 }}>
      <Piano
        activeNoteIds={activeNoteIds}
        isSelectionActive
        onNoteClick={toggle}
      />
    </div>
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Demo />
    </StrictMode>,
  );
}
