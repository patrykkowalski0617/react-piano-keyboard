import { type JSX, useMemo, useRef, useState } from "react";

import * as S from "./parts";

import { useHorizontalScroll } from "./useHorizontalScroll";
import { getNotesFromNoteId, type NoteId, type NoteObject } from "./notes";

import { usePianoScroll } from "./hooks";

import { PianoKey } from "./PianoKey/PianoKey";

import { DEFAULT_FIRST_NOTE_ID, DEFAULT_NUMBER_OF_KEYS } from "./constants";

export interface PianoProps {
  activeNoteIds?: readonly string[];
  isSelectionActive?: boolean;
  noteLabel?: (note: NoteObject) => string | null;
  onNoteHover?: (noteId: string | null) => void;
  onNoteClick?: (noteId: string) => void;
  firstNoteNoteId?: NoteId;
  numberOfKeys?: number;
}

export function Piano({
  activeNoteIds = [],
  isSelectionActive = false,
  noteLabel,
  onNoteHover,
  onNoteClick,
  firstNoteNoteId = DEFAULT_FIRST_NOTE_ID,
  numberOfKeys = DEFAULT_NUMBER_OF_KEYS,
}: PianoProps): JSX.Element {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredNoteId, setHoveredNoteId] = useState<string | null>(null);

  const pianoNotes = useMemo(
    () => getNotesFromNoteId({ firstNoteNoteId, length: numberOfKeys }),
    [firstNoteNoteId, numberOfKeys],
  );

  const activeSet = useMemo(() => new Set(activeNoteIds), [activeNoteIds]);

  useHorizontalScroll(scrollRef);
  usePianoScroll(scrollRef, [...activeNoteIds].join(","));

  const handleHover = (noteId: string | null) => {
    setHoveredNoteId(noteId);
    onNoteHover?.(noteId);
  };

  return (
    <S.ShadowWrapper>
      <S.PianoShadow />
      <S.InstrumentScrollWrapper ref={scrollRef}>
        <S.PianoWrapper>
          <S.PianoKeysTopShadow />
          <S.PianoKeysLeftSideShadow />
          <S.PianoKeysRightSideShadow />
          <S.Piano $numberOfKeys={numberOfKeys}>
            {pianoNotes.map((noteObject) => (
              <PianoKey
                key={noteObject.noteId}
                noteObject={noteObject}
                isPushed={
                  hoveredNoteId === noteObject.noteId ||
                  activeSet.has(noteObject.noteId)
                }
                isSelectionActive={isSelectionActive}
                label={
                  noteLabel ? noteLabel(noteObject) : noteObject.sharpNoteName
                }
                onHover={handleHover}
                onClick={onNoteClick}
              />
            ))}
          </S.Piano>
        </S.PianoWrapper>
      </S.InstrumentScrollWrapper>
    </S.ShadowWrapper>
  );
}
