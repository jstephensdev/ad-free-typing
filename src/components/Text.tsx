import { useLayoutEffect, useRef } from 'react';
import { useAppSelector } from '../hooks/useReduxHooks';
import {
  selectCurrentChar,
  selectIncomingChars,
  selectMistakeCount,
  selectOutgoingChars
} from '../store/roundSelectors';
import { TypingInput } from './TypingInput';

// matches the height of .text-lines
const visibleLines = 3;

export const Text = (): JSX.Element => {
  const incomingChars = useAppSelector(selectIncomingChars);
  const outgoingChars = useAppSelector(selectOutgoingChars);
  const currentChar = useAppSelector(selectCurrentChar);
  const mistakeCount = useAppSelector(selectMistakeCount);
  const linesRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);

  // keeps the current line at the top, so the lines below it can be read ahead
  useLayoutEffect(() => {
    const showCurrentLine = () => {
      const lines = linesRef.current;
      const current = currentRef.current;
      if (!lines || !current) {
        return;
      }
      const lineHeight = lines.clientHeight / visibleLines;
      // the browser stops at the last lines, so they stay full near the end of a round
      lines.scrollTop = Math.floor(current.offsetTop / lineHeight) * lineHeight || 0;
    };
    showCurrentLine();
    window.addEventListener('resize', showCurrentLine);
    return () => window.removeEventListener('resize', showCurrentLine);
  }, [outgoingChars, currentChar]);

  return (
    <section className="text-section">
      <TypingInput />
      <div className="text-lines" ref={linesRef}>
        <span aria-label={outgoingChars} className="character-out">
          {outgoingChars}
        </span>
        {/* a new key restarts the animation on every mistake */}
        <span
          key={mistakeCount}
          ref={currentRef}
          aria-label={currentChar}
          className={mistakeCount ? 'character-current mistake' : 'character-current'}
        >
          {currentChar}
        </span>
        <span aria-label={incomingChars}>{incomingChars}</span>
      </div>
      <p className="tap-hint">Tap the text to start typing</p>
    </section>
  );
};
