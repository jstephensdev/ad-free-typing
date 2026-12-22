import { currentTime } from '../services/currentTime';
import { formatDuration } from '../services/formatDuration';
import { formatTimestamp } from '../services/formatTimestamp';
import {
  selectAccuracy,
  selectErrorRate,
  selectIsFinished,
  selectWordsDuration,
  selectWpm
} from './roundSelectors';
import { keyTyped, roundStarted, TextMode } from './slices/roundSlice';
import { setUrl } from './slices/routingSlice';
import { addRecentStat } from './slices/statsSlice';
import type { AppThunk } from './store';

// keeps the current mode unless another one is given
export const startNewRound =
  (mode?: TextMode): AppThunk =>
  (dispatch, getState) => {
    dispatch(roundStarted(mode ?? getState().round.mode));
    dispatch(setUrl('/'));
  };

export const typeKey =
  (key: string): AppThunk =>
  (dispatch, getState) => {
    // keys such as Shift and Backspace are not typed characters
    if (key.length !== 1) {
      return;
    }
    dispatch(keyTyped(key));

    const state = getState();
    if (!selectIsFinished(state)) {
      return;
    }
    const { mode } = state.round;
    dispatch(
      addRecentStat({
        mode,
        duration: formatDuration(selectWordsDuration(state)),
        wpm: selectWpm(state),
        acc: selectAccuracy(state),
        errorRate: selectErrorRate(state),
        timeDateStamp: formatTimestamp(currentTime())
      })
    );
    dispatch(setUrl('/recentStats'));
    dispatch(roundStarted(mode));
  };
