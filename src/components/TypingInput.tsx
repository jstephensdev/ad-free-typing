import { ChangeEvent, useRef } from 'react';
import { useAppDispatch } from '../hooks/useReduxHooks';
import { findTypedChar } from '../services/findTypedChar';
import { typeKey } from '../store/roundActions';

// An invisible field over the text. Tapping it opens the phone's keyboard, which only appears for
// a focused field. Keys that report their character are handled by useKeyDetection instead, and
// never reach the field's value.
export const TypingInput = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const previousValue = useRef('');

  // the value is left to grow, since clearing it can confuse keyboards that are composing a word
  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const char = findTypedChar(previousValue.current, target.value);
    previousValue.current = target.value;
    dispatch(typeKey(char));
  };

  return (
    <input
      type="text"
      className="typing-input"
      aria-label="Type the text here"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="none"
      spellCheck={false}
      onChange={handleChange}
    />
  );
};
