import { fireEvent, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Keyboard } from '../../components/Keyboard/Keyboard';

test.each([
  ['a', ['a']],
  ['A', ['a']],
  ['.', ['>.']],
  ['>', ['>.']],
  ['<', ['<,']],
  ['CapsLock', ['Caps']],
  ['Shift', ['Shift', 'Shift']],
  [' ', ['Space']]
])('pressing "%s" highlights only its key', (key, highlighted) => {
  render(
    <Provider store={store}>
      <Keyboard />
    </Provider>
  );
  fireEvent.keyDown(window, { key });
  const pressed = Array.from(document.querySelectorAll('.key-pressed'));
  expect(pressed.map((element) => element.textContent)).toEqual(highlighted);
});
