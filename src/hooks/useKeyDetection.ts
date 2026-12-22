import { useEffect, useRef, useState } from 'react';

const specialKeys: string[] = [
  'CapsLock',
  'Shift',
  'Control',
  'WakeUp',
  'Alt',
  'Tab',
  'Backspace',
  'Enter'
];

export const useKeyDetection = (callback: (key: string) => void): string => {
  const [keyPress, setKeyPress] = useState('');
  // the physical key, since e.key can change before release if Shift is let go first
  const pressedCode = useRef('');

  useEffect(() => {
    const downHandler = (e: KeyboardEvent): void => {
      // disabling space scroll
      if (e.key === ' ') {
        e.preventDefault();
      }
      if (keyPress !== e.key || e.key.length === 1 || specialKeys.includes(e.key)) {
        pressedCode.current = e.code;
        setKeyPress(e.key);
        callback && callback(e.key);
      }
    };

    const upHandler = (e: KeyboardEvent): void => {
      if (e.code === pressedCode.current) {
        setKeyPress('');
      }
    };

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  });
  return keyPress;
};
