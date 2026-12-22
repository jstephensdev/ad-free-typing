import { useEffect, useRef, useState } from 'react';

const buttonSelector = 'button, [role="button"]';

// Cmd or Ctrl with a character, but not AltGr, which reports Ctrl and Alt together
const isShortcut = (e: KeyboardEvent): boolean =>
  e.key.length === 1 && (e.metaKey || (e.ctrlKey && !e.altKey));

export const useKeyDetection = (callback: (key: string) => void): string => {
  const [keyPress, setKeyPress] = useState('');
  // the physical key, since e.key can change before release if Shift is let go first
  const pressedCode = useRef('');

  useEffect(() => {
    const downHandler = (e: KeyboardEvent): void => {
      if (isShortcut(e)) {
        return;
      }

      // phone keyboards may not report the character, so it's read from the field instead
      const inField = e.target instanceof HTMLInputElement;
      if (inField && (e.isComposing || e.keyCode === 229)) {
        return;
      }

      const focused = document.activeElement;
      const focusedButton =
        focused instanceof HTMLElement && focused.matches(buttonSelector) ? focused : null;

      if (e.key === ' ') {
        // let Space activate the focused button
        if (focusedButton) {
          return;
        }
        // disabling space scroll
        e.preventDefault();
      } else if (e.key.length === 1) {
        // a clicked button keeps focus, so release it or the next Space would press it again
        focusedButton?.blur();
        // counted here, so keep it out of the field or it would count twice
        if (inField) {
          e.preventDefault();
        }
      }

      // a held key counts once
      if (e.repeat) {
        return;
      }
      pressedCode.current = e.code;
      setKeyPress(e.key);
      callback(e.key);
    };

    const upHandler = (e: KeyboardEvent): void => {
      if (e.code === pressedCode.current) {
        setKeyPress('');
      }
    };

    // keyup is not received if the key is released in another window
    const blurHandler = (): void => {
      pressedCode.current = '';
      setKeyPress('');
    };

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);
    window.addEventListener('blur', blurHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
      window.removeEventListener('blur', blurHandler);
    };
  });
  return keyPress;
};
