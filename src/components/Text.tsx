import { useAppSelector } from '../hooks/useReduxHooks';
import {
  selectCurrentChar,
  selectIncomingChars,
  selectOutgoingChars
} from '../store/roundSelectors';

export const Text = (): JSX.Element => {
  const text = useAppSelector((state) => state.round.text);
  const incomingChars = useAppSelector(selectIncomingChars);
  const outgoingChars = useAppSelector(selectOutgoingChars);
  const currentChar = useAppSelector(selectCurrentChar);

  return (
    <section className="text-section">
      <p>
        <span aria-label={outgoingChars} className="character-out">
          {outgoingChars.slice(-24)}
        </span>
        <span aria-label={currentChar} className="character-current">
          {currentChar}
        </span>
        {/* the text repeats so the line stays full near the end of a round */}
        <span aria-label={incomingChars}>{`${incomingChars} ${text}`.slice(0, 24)}</span>
      </p>
    </section>
  );
};
