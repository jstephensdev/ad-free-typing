import { goTo } from '../../store/navigation';
import { store } from '../../store/store';

const pushState = vi.spyOn(window.history, 'pushState');

beforeEach(() => {
  pushState.mockClear();
});

test('goTo shows the page and adds it to the browser history', () => {
  store.dispatch(goTo('/recentStats'));
  expect(store.getState().routing.pathname).toBe('/recentStats');
  expect(pushState).toHaveBeenCalledWith(null, '', '/recentStats');
});

test('goTo does not add the page that is already open to the history', () => {
  store.dispatch(goTo('/'));
  expect(store.getState().routing.pathname).toBe('/');
  expect(pushState).not.toHaveBeenCalled();
});
