# react-piano-keyboard

A polished, controlled React piano-keyboard component (built with styled-components).
Extracted from a larger app as a standalone, reusable package.

- **Controlled** — you own the state; the component only renders and emits events.
- **Zero app coupling** — depends only on `react` and `styled-components` (peer deps).
- **Themeable** — styling is driven by a handful of CSS custom properties.

## Install

```bash
pnpm add react-piano-keyboard styled-components
```

`react`, `react-dom`, and `styled-components` are peer dependencies.

## Usage

```tsx
import { useState } from "react";
import { Piano } from "react-piano-keyboard";
import "react-piano-keyboard/theme.css"; // default CSS variables (or define your own)

export function Example() {
  const [activeNoteIds, setActiveNoteIds] = useState<string[]>([
    "C-4",
    "E-4",
    "G-4",
  ]);

  return (
    <Piano
      activeNoteIds={activeNoteIds}
      isSelectionActive
      onNoteClick={(noteId) =>
        setActiveNoteIds((current) =>
          current.includes(noteId)
            ? current.filter((id) => id !== noteId)
            : [...current, noteId],
        )
      }
    />
  );
}
```

Note IDs use the format `"<SharpNoteName>-<octave>"`, e.g. `"C-4"`, `"F#-3"`.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `activeNoteIds` | `readonly string[]` | `[]` | Note IDs rendered as pushed/highlighted. |
| `isSelectionActive` | `boolean` | `false` | Whether a selection context is active (affects key styling). |
| `noteLabel` | `(note: NoteObject) => string \| null` | sharp name | Label shown on a key; return `null` for no label. |
| `onNoteHover` | `(noteId: string \| null) => void` | — | Fired when a key is hovered / un-hovered. |
| `onNoteClick` | `(noteId: string) => void` | — | Fired when a key is clicked. |
| `firstNoteNoteId` | `NoteId` | `"E-2"` | First (lowest) key. |
| `numberOfKeys` | `number` | `49` | Number of keys to render. |

Hover state is handled internally; `onNoteHover` is only a notification.

## Theming

The component reads these CSS custom properties (import `theme.css` for sensible defaults, or set them yourself on any ancestor):

| Variable | Default | Role |
|---|---|---|
| `--background` | `hsl(0, 0%, 11%)` | Base surface / key face |
| `--foreground` | `hsl(0, 0%, 96%)` | White-key surface, label |
| `--instrument` | `hsl(38, 100%, 56%)` | Instrument accent |
| `--muted` | `hsl(0, 0%, 40%)` | Piano body tint |
| `--primary` | `hsl(20, 52%, 44%)` | Label border |
| `--void` | `hsl(0, 0%, 3%)` | Deep shadow |

## Development

```bash
pnpm install
pnpm dev      # local demo (index.html + src/demo.tsx)
pnpm build    # type-check + build library into dist/
```

## License

MIT
