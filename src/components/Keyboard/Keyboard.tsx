import { KeyboardRows, key } from './KeyboardRows';
import { useAppDispatch, useAppSelector } from '../../hooks/useReduxHooks';
import { useKeyDetection } from '../../hooks/useKeyDetection';
import { currentTime } from '../../services/currentTime';
import { formatDuration } from '../../services/formatDuration';
import {
  resetStats,
  setAcc,
  setDuration,
  setRecentStat,
  setStartTime,
  setWordCount,
  setWpm
} from '../../store/slices/statsSlice';
import {
  setIncomingChars,
  setCurrentChar,
  setOutgoingChars,
  setTypedChars,
  TextMode,
  setText
} from '../../store/slices/textSlice';
import { setUrl } from '../../store/slices/routingSlice';

export const Keyboard = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const keyRows: Array<Array<key>> = KeyboardRows;
  const startTime = useAppSelector((state) => state.stats.startTime);
  const text = useAppSelector((state) => state.text.text);
  const incomingChars = useAppSelector((state) => state.text.incomingChars);
  const outgoingChars = useAppSelector((state) => state.text.outgoingChars);
  const currentChar = useAppSelector((state) => state.text.currentChar);
  const typedChars = useAppSelector((state) => state.text.typedChars);
  const wordCount = useAppSelector((state) => state.stats.wordCount);
  const mode: TextMode = useAppSelector((state) => state.text.mode);

  const keyPressed = useKeyDetection((key: string) => {
    let updatedTypedChars = typedChars + key;
    let updatedOutgoingChars = outgoingChars;
    let updatedIncomingChars = incomingChars;

    if (key === currentChar) {
      if (startTime === 0) {
        dispatch(setStartTime(currentTime()));
      }
      dispatch(setTypedChars(updatedTypedChars));
      dispatch(setOutgoingChars((updatedOutgoingChars += currentChar)));
      dispatch(setCurrentChar(incomingChars.charAt(0)));
      updatedIncomingChars = incomingChars.substring(1);
      if (updatedIncomingChars.split(' ').length < 10) {
        updatedIncomingChars += ' ' + text;
      }
      dispatch(setIncomingChars(updatedIncomingChars));

      if (incomingChars.charAt(0) === ' ') {
        dispatch(setWordCount(wordCount + 1));
        const durationInMinutes = (currentTime() - startTime) / 60000.0;
        dispatch(setWpm(((wordCount + 1) / durationInMinutes).toFixed(2)));
        dispatch(setDuration(formatDuration(currentTime() - startTime)));
      }
    }
    // keys such as Shift and Backspace are not typed characters
    if (key.length === 1) {
      dispatch(setTypedChars(updatedTypedChars));
      dispatch(setAcc(((updatedOutgoingChars.length * 100) / updatedTypedChars.length).toFixed(2)));
    }
    if (text.length === updatedOutgoingChars.length) {
      dispatch(setRecentStat(mode));
      dispatch(setUrl('/recentStats'));
      dispatch(resetStats());
      dispatch(setText(mode));
    }
  });

  // the letter keys are named in lowercase
  const pressedName = keyPressed.length === 1 ? keyPressed.toLowerCase() : keyPressed;
  const isPressed = ({ name, key }: key): boolean =>
    pressedName === key ||
    (Array.isArray(name) ? name.includes(pressedName) : pressedName === name);

  return (
    <section>
      <div className="keyboard">
        {keyRows.map((row: Array<key>, index) => (
          <div className="keyboard-row" key={index}>
            {row.map((key: key) => (
              <div
                className={isPressed(key) ? key.class + ' key-pressed' : key.class}
                key={`${key.id} + ${key.name}`}
              >
                {Array.isArray(key.name) ? (
                  <>
                    <span>{key.name[0]}</span>
                    <span>{key.name[1]}</span>
                  </>
                ) : (
                  key.name
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
