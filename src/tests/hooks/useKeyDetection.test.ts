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
  const callback = vi.fn();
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

test.each([
  ['Cmd', { metaKey: true }],
  ['Ctrl', { ctrlKey: true }]
])('ignores %s shortcuts', (_, modifier) => {
  const callback = vi.fn();
  const { result } = renderHook(() => useKeyDetection(callback));
  fireEvent.keyDown(window, { key: 'c', code: 'KeyC', ...modifier });
  expect(callback).not.toHaveBeenCalled();
  expect(result.current).toBe('');
});

test('accepts characters typed with AltGr', () => {
  const callback = vi.fn();
  renderHook(() => useKeyDetection(callback));
  fireEvent.keyDown(window, { key: '@', code: 'KeyQ', ctrlKey: true, altKey: true });
  expect(callback).toHaveBeenCalledWith('@');
});

test('counts a held key once', () => {
  const callback = vi.fn();
  renderHook(() => useKeyDetection(callback));
  fireEvent.keyDown(window, a);
  fireEvent.keyDown(window, { ...a, repeat: true });
  expect(callback).toHaveBeenCalledTimes(1);
});

test('clears the pressed key when the window loses focus', () => {
  const { result } = renderHook(() => useKeyDetection(() => {}));
  fireEvent.keyDown(window, a);
  fireEvent.blur(window);
  expect(result.current).toBe('');
});

describe('Space', () => {
  const space = { key: ' ', code: 'Space' };
  let button: HTMLButtonElement;

  beforeEach(() => {
    button = document.createElement('button');
    document.body.append(button);
  });

  afterEach(() => {
    button.remove();
  });

  test('is typed without scrolling when no button is focused', () => {
    const callback = vi.fn();
    renderHook(() => useKeyDetection(callback));
    // fireEvent returns false when the default action is prevented
    expect(fireEvent.keyDown(document.body, space)).toBe(false);
    expect(fireEvent.keyDown(document.body, { ...space, repeat: true })).toBe(false);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test('is left to a focused button', () => {
    const callback = vi.fn();
    renderHook(() => useKeyDetection(callback));
    button.focus();
    expect(fireEvent.keyDown(button, space)).toBe(true);
    expect(callback).not.toHaveBeenCalled();
  });

  test('is typed again once typing starts after a button was used', () => {
    const callback = vi.fn();
    renderHook(() => useKeyDetection(callback));
    button.focus();
    fireEvent.keyDown(button, a);
    expect(button).not.toHaveFocus();
    fireEvent.keyDown(document.body, space);
    expect(callback.mock.calls).toEqual([['a'], [' ']]);
  });
});
