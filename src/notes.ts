export const NOTES_SHARP = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
] as const;

export const NOTES_FLAT = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
] as const;

export type SharpNoteName = (typeof NOTES_SHARP)[number];
export type FlatNoteName = (typeof NOTES_FLAT)[number];

export type NoteId = `${SharpNoteName}-${number}`;

export interface NoteObject {
  sharpNoteName: SharpNoteName;
  flatNoteName: FlatNoteName;
  octaveNumber: number;
  isEnharmonic: boolean;
  noteId: NoteId;
}

export const getNotes = ({
  firstNote = "C",
  firstOctave = 0,
  length = 12,
}: {
  firstNote?: SharpNoteName | FlatNoteName;
  firstOctave?: number;
  length?: number;
}): NoteObject[] => {
  const startIndex =
    (NOTES_SHARP as readonly string[]).indexOf(firstNote) !== -1
      ? (NOTES_SHARP as readonly string[]).indexOf(firstNote)
      : (NOTES_FLAT as readonly string[]).indexOf(firstNote);

  if (startIndex === -1) {
    throw new Error(`Note "${firstNote}" is not a valid noteObject.`);
  }

  return Array.from({ length }, (_, i) => {
    const totalIndex = startIndex + i;
    const noteIndex = totalIndex % 12;
    const octaveOffset = Math.floor(totalIndex / 12);

    const sharpNoteName = NOTES_SHARP[noteIndex] as SharpNoteName;
    const flatNoteName = NOTES_FLAT[noteIndex] as FlatNoteName;
    const octaveNumber = firstOctave + octaveOffset;
    const isEnharmonic = flatNoteName !== sharpNoteName;
    const noteId = `${sharpNoteName}-${octaveNumber}` as NoteId;

    return {
      sharpNoteName,
      flatNoteName,
      octaveNumber,
      isEnharmonic,
      noteId,
    };
  });
};

interface GetNotesFromNoteIdProps {
  firstNoteNoteId: NoteId;
  length?: number;
}

export const getNotesFromNoteId = ({
  firstNoteNoteId,
  length = 12,
}: GetNotesFromNoteIdProps): NoteObject[] => {
  const [noteName, octaveStr] = firstNoteNoteId.split("-");
  const octave = parseInt(octaveStr, 10);

  const isValidNoteName = !!noteName;
  const isValidOctave = !isNaN(octave);

  if (!isValidNoteName || !isValidOctave) {
    throw new Error(
      `Invalid NoteId format: ${firstNoteNoteId}. Expected format: "NoteName-Octave" (e.g., "C#-2")`,
    );
  }

  return getNotes({
    firstNote: noteName as SharpNoteName,
    firstOctave: octave,
    length,
  });
};
