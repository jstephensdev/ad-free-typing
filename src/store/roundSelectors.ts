import type { RootState } from './store';

export const selectOutgoingChars = ({ round }: RootState): string =>
  round.text.slice(0, round.position);

export const selectCurrentChar = ({ round }: RootState): string =>
  round.text.charAt(round.position);

export const selectIncomingChars = ({ round }: RootState): string =>
  round.text.slice(round.position + 1);

export const selectProgress = ({ round }: RootState): number =>
  (round.position / round.text.length) * 100;

export const selectIsFinished = ({ round }: RootState): boolean =>
  round.position === round.text.length;

export const selectMistakeCount = ({ round }: RootState): number =>
  round.typedCount - round.position;

const selectWordCount = (state: RootState): number => {
  const { text, position } = state.round;
  // a word is finished once the next character is a space, or the text ends
  const spaces = text.slice(0, position + 1).split(' ').length - 1;
  return selectIsFinished(state) ? spaces + 1 : spaces;
};

// the time from the first correct character to the end of the last finished word
export const selectWordsDuration = ({ round }: RootState): number =>
  round.lastWordTime - round.startTime;

export const selectWpm = (state: RootState): string => {
  const minutes = selectWordsDuration(state) / 60000;
  // no time has passed before the first word is finished, or if it is a single letter
  return minutes > 0 ? (selectWordCount(state) / minutes).toFixed(2) : '00.00';
};

export const selectAccuracy = ({ round }: RootState): string =>
  round.typedCount === 0 ? '000.00' : ((round.position * 100) / round.typedCount).toFixed(2);

export const selectErrorRate = (state: RootState): string =>
  state.round.typedCount === 0 ? '000.00' : (100 - Number(selectAccuracy(state))).toFixed(2);
