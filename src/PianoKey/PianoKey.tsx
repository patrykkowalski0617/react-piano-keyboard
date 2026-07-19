import { type NoteObject } from "../notes";

import * as S from "./parts/parts";

import { KeyLabel } from "./KeyLabel";
import { usePianoKey } from "./hooks/usePianoKey";

import { BlacKeyJustifyContainer } from "./parts/blackKeys";
import { WhiteKeyJustifyContainer } from "./parts/whiteKeys";

interface PianoKeyProps {
  noteObject: NoteObject;
  isPushed: boolean;
  isSelectionActive: boolean;
  label: string | null;
  onHover: (noteId: string | null) => void;
  onClick?: (noteId: string) => void;
}

export const PianoKey = ({
  noteObject,
  isPushed,
  isSelectionActive,
  label,
  onHover,
  onClick,
}: PianoKeyProps) => {
  const { isWhitePianoKey, pianoKeyShape } = usePianoKey({ noteObject });

  const labelElement = label ? (
    <KeyLabel $isVisible={isPushed}>{label}</KeyLabel>
  ) : null;

  return (
    <S.KeyWrapper
      $isWhitePianoKey={isWhitePianoKey}
      $pianoKeyShape={pianoKeyShape}
      onMouseOver={() => onHover(noteObject.noteId)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick?.(noteObject.noteId)}
      data-piano-scroll-target={isPushed}
    >
      <S.Key
        $isShapeSelected={isSelectionActive}
        $isWhitePianoKey={isWhitePianoKey}
        $pianoKeyShape={pianoKeyShape}
        $isPushed={isPushed}
      ></S.Key>
      {isWhitePianoKey ? (
        <WhiteKeyJustifyContainer>{labelElement}</WhiteKeyJustifyContainer>
      ) : (
        <BlacKeyJustifyContainer>{labelElement}</BlacKeyJustifyContainer>
      )}
    </S.KeyWrapper>
  );
};
