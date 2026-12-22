import { act, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { RecentStats } from '../../components/RecentStats';
import { addRecentStat, RecentStat, removeAllStats } from '../../store/slices/statsSlice';
import { TextMode } from '../../store/slices/roundSlice';

const makeRounds = (count: number): RecentStat[] =>
  Array.from({ length: count }, (_, index) => ({
    mode: TextMode.words,
    duration: '00:05',
    wpm: String(index),
    acc: '100.00',
    errorRate: '0.00',
    timeDateStamp: `round ${index}`
  }));

// round 0 is the most recent
const saveRounds = (count: number) =>
  makeRounds(count)
    .reverse()
    .forEach((round) => store.dispatch(addRecentStat(round)));

const renderRounds = (count: number) => {
  saveRounds(count);
  render(
    <Provider store={store}>
      <RecentStats />
    </Provider>
  );
};

beforeEach(() => {
  store.dispatch(removeAllStats());
});

test('renders recentStats', () => {
  renderRounds(0);
  expect(screen.getByText(/Complete a round/i)).toBeInTheDocument();
});

test.each([
  [0, false, false],
  [1, true, false],
  [2, true, true]
])('with %i rounds, shows clear all: %s, sort by: %s', (count, clearAll, sortBy) => {
  renderRounds(count);
  expect(screen.queryByText(/Clear All Rounds/i) !== null).toBe(clearAll);
  expect(screen.queryByText(/Sort By/i) !== null).toBe(sortBy);
});

const click = (name: string) => fireEvent.click(screen.getByText(name));

// the menu positions itself just after it opens, so wait for that to finish
const openSortMenu = () =>
  act(async () => {
    click('Sort By');
  });

const sortByWpm = async () => {
  await openSortMenu();
  click('WPM (Highest to Lowest)');
};

const highlightedSort = async () => {
  await openSortMenu();
  return document.querySelector('.dropdown-item.active')?.textContent;
};

test('changing the sort goes back to the first page', async () => {
  renderRounds(20);
  click('Next');
  await sortByWpm();
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  expect(screen.getByText('round 19')).toBeInTheDocument();
});

test('clearing all rounds resets the sort and page', async () => {
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
  renderRounds(20);
  await sortByWpm();
  click('Next');
  click('Clear All Rounds');
  confirm.mockRestore();
  expect(screen.getByText('Complete a round')).toBeInTheDocument();
  expect(screen.queryByText(/Page \d/)).not.toBeInTheDocument();

  act(() => saveRounds(2));
  expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
  expect(await highlightedSort()).toBe('Recent to Least Recent');
});

test('declining to clear keeps the rounds', () => {
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  renderRounds(2);
  click('Clear All Rounds');
  confirm.mockRestore();
  expect(screen.getByText('round 0')).toBeInTheDocument();
});

test('the border stays on the most recent round after sorting', async () => {
  renderRounds(20);
  const marked = () => document.querySelector('.most-recent-stat')?.textContent;
  expect(marked()).toContain('round 0');

  await sortByWpm();
  expect(marked()).toBeUndefined();

  click('Next');
  click('Next');
  expect(marked()).toContain('round 0');
});
