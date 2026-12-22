import { fireEvent, renderHook } from '@testing-library/react';
import { useKeyDetection } from '../../hooks/useKeyDetection';

test('renders useKeyDetection hook', () => {
  const { result } = renderHook(() => useKeyDetection(() => {}));
  expect(result).toStrictEqual(JSON.parse(JSON.stringify({ current: '' })));
});

const a = { key: 'a', code: 'KeyA' };
const b = { key: 'b', code: 'KeyB' };

test('clears the pressed key when it is released', () => {
  const { result } = renderHook(() => useKeyDetection(() => {}));
  fireEvent.keyDown(window, a);
  expect(result.current).toBe('a');
  fireEvent.keyUp(window, a);
  expect(result.current).toBe('');
});

test('registers repeated presses of the same key', () => {
  const callback = jest.fn();
  renderHook(() => useKeyDetection(callback));
  [1, 2].forEach(() => {
    fireEvent.keyDown(window, a);
    fireEvent.keyUp(window, a);
  });
  expect(callback).toHaveBeenCalledTimes(2);
});

test('keeps the latest key when an earlier one is released', () => {
  const { result } = renderHook(() => useKeyDetection(() => {}));
  fireEvent.keyDown(window, a);
  fireEvent.keyDown(window, b);
  fireEvent.keyUp(window, a);
  expect(result.current).toBe('b');
});

test('clears a shifted key when Shift is released first', () => {
  const { result } = renderHook(() => useKeyDetection(() => {}));
  fireEvent.keyDown(window, { key: '!', code: 'Digit1' });
  fireEvent.keyUp(window, { key: 'Shift', code: 'ShiftLeft' });
  fireEvent.keyUp(window, { key: '1', code: 'Digit1' });
  expect(result.current).toBe('');
});
