import { type NoteObject } from "../../notes";
import { type KeyTypes } from "../../constants";

interface UsePianoKeyParams {
  noteObject: NoteObject;
}

export function usePianoKey({ noteObject }: UsePianoKeyParams) {
  const pianoKeyShape = noteObject.sharpNoteName as KeyTypes;
  const isWhitePianoKey = !noteObject.sharpNoteName.includes("#");

  return { isWhitePianoKey, pianoKeyShape };
}
