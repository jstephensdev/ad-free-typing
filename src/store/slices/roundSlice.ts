import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import {
  fakerText,
  fakerWords,
  fakerAlphaNumeric,
  fakerNumbers,
  phrases
} from '../../services/text';
import { currentTime } from '../../services/currentTime';
import { readStorage } from '../../services/storage';

export enum TextMode {
  words = 'Words',
  numbers = 'Numbers',
  loremSentences = 'Lorem Ipsum Sentences',
  alphaNumeric = 'Alphanumeric',
  phrases = 'Phrases',
  easyPhrases = 'Easy Phrases'
}

export const modes: Array<TextMode> = [
  TextMode.words,
  TextMode.numbers,
  TextMode.loremSentences,
  TextMode.alphaNumeric,
  TextMode.phrases,
  TextMode.easyPhrases
];

export const newTextByMode = (mode: TextMode): string => {
  let text = '';
  if (mode === TextMode.words) {
    text = fakerWords(5);
  } else if (mode === TextMode.numbers) {
    text = fakerNumbers(5);
  } else if (mode === TextMode.loremSentences) {
    text = fakerText();
  } else if (mode === TextMode.alphaNumeric) {
    text = fakerAlphaNumeric(5);
  } else if (mode === TextMode.phrases) {
    text = phrases();
  } else if (mode === TextMode.easyPhrases) {
    text = phrases('easy');
  }
  return text;
};

export interface RoundState {
  mode: TextMode;
  text: string;
  // how many characters of the text have been typed correctly
  position: number;
  // every character typed, including mistakes
  typedCount: number;
  // 0 until the first correct character
  startTime: number;
  // 0 until the first word is finished
  lastWordTime: number;
}

const newRound = (mode: TextMode, text: string): RoundState => ({
  mode,
  text,
  position: 0,
  typedCount: 0,
  startTime: 0,
  lastWordTime: 0
});

const savedMode = readStorage('textOption') as TextMode;
const initialMode = modes.includes(savedMode) ? savedMode : TextMode.words;

// the prepare functions supply the random text and the time, so the reducers stay pure
export const RoundSlice = createSlice({
  name: 'round',
  initialState: newRound(initialMode, newTextByMode(initialMode)),
  reducers: {
    roundStarted: {
      reducer: (_, action: PayloadAction<{ mode: TextMode; text: string }>) =>
        newRound(action.payload.mode, action.payload.text),
      prepare: (mode: TextMode) => ({ payload: { mode, text: newTextByMode(mode) } })
    },
    keyTyped: {
      reducer: (state, action: PayloadAction<{ key: string; time: number }>) => {
        const { key, time } = action.payload;
        state.typedCount += 1;
        if (key !== state.text.charAt(state.position)) {
          return;
        }
        if (state.startTime === 0) {
          state.startTime = time;
        }
        state.position += 1;
        const nextChar = state.text.charAt(state.position);
        if (nextChar === ' ' || nextChar === '') {
          state.lastWordTime = time;
        }
      },
      prepare: (key: string) => ({ payload: { key, time: currentTime() } })
    }
  }
});

export const { roundStarted, keyTyped } = RoundSlice.actions;

export default RoundSlice.reducer;
