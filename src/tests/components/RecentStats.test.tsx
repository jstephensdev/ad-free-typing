import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import React from 'react';
import { RecentStats } from '../../components/RecentStats';
import { RecentStat } from '../../store/slices/statsSlice';
import { TextMode } from '../../store/slices/textSlice';

let fakeRecentStats: RecentStat[] = [];
const setup = () => {
  render(
    <Provider store={store}>
      <RecentStats recentStats={fakeRecentStats} />
    </Provider>
  );
};

setup();

afterEach(() => {
  fakeRecentStats = [];
  setup();
});

test('renders recentStats', () => {
  const completeARoundText = screen.getByText(/Complete a round/i);
  expect(completeARoundText).toBeInTheDocument();
});

test('renders sort by when there are more than 1 recent stat', () => {
  fakeRecentStats = [
    {
      mode: TextMode.phrases,
      duration: 'string',
      wpm: 'string',
      acc: 'string',
      errorRate: 'string',
      timeDateStamp: 'date'
    },
    {
      mode: TextMode.phrases,
      duration: 'string',
      wpm: 'string',
      acc: 'string',
      errorRate: 'string',
      timeDateStamp: 'date'
    }
  ];
  setup();
  const sortBy = screen.getByText(/Sort By/i);
  expect(sortBy).toBeInTheDocument();
});

const renderRounds = (count: number) => {
  cleanup();
  fakeRecentStats = Array.from({ length: count }, () => ({
    mode: TextMode.words,
    duration: '00:05',
    wpm: '20.00',
    acc: '100.00',
    errorRate: '0.00',
    timeDateStamp: 'date'
  }));
  setup();
};

test.each([
  [0, false, false],
  [1, true, false],
  [2, true, true]
])('with %i rounds, shows clear all: %s, sort by: %s', (count, clearAll, sortBy) => {
  renderRounds(count);
  expect(screen.queryByText(/Clear All Rounds/i) !== null).toBe(clearAll);
  expect(screen.queryByText(/Sort By/i) !== null).toBe(sortBy);
});

const makeRounds = (count: number): RecentStat[] =>
  Array.from({ length: count }, (_, index) => ({
    mode: TextMode.words,
    duration: '00:05',
    wpm: String(index),
    acc: '100.00',
    errorRate: '0.00',
    timeDateStamp: `round ${index}`
  }));

const renderList = (rounds: RecentStat[]) => {
  cleanup();
  const list = (stats: RecentStat[]) => (
    <Provider store={store}>
      <RecentStats recentStats={stats} />
    </Provider>
  );
  const { rerender } = render(list(rounds));
  return (next: RecentStat[]) => rerender(list(next));
};

const click = (name: string) => fireEvent.click(screen.getByText(name));

const sortByWpm = () => {
  click('Sort By');
  click('WPM (Highest to Lowest)');
};

const highlightedSort = () => {
  click('Sort By');
  return document.querySelector('.dropdown-item.active')?.textContent;
};

test('changing the sort goes back to the first page', () => {
  renderList(makeRounds(20));
  click('Next');
  sortByWpm();
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  expect(screen.getByText('round 19')).toBeInTheDocument();
});

test('a changed list goes back to the default sort and first page', () => {
  const update = renderList(makeRounds(20));
  sortByWpm();
  click('Next');
  update(makeRounds(21));
  expect(screen.getByText('Page 1 of 3')).toBeInTheDocument();
  expect(screen.getByText('round 0')).toBeInTheDocument();
  expect(highlightedSort()).toBe('Recent to Least Recent');
});

test('clearing all rounds resets the sort and page', () => {
  const update = renderList(makeRounds(20));
  sortByWpm();
  click('Next');
  update([]);
  expect(screen.getByText('Complete a round')).toBeInTheDocument();
  expect(screen.queryByText(/Page \d/)).not.toBeInTheDocument();

  update(makeRounds(2));
  expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
  expect(highlightedSort()).toBe('Recent to Least Recent');
});

test('the border stays on the most recent round after sorting', () => {
  renderList(makeRounds(20));
  const marked = () => document.querySelector('.most-recent-stat')?.textContent;
  expect(marked()).toContain('round 0');

  sortByWpm();
  expect(marked()).toBeUndefined();

  click('Next');
  click('Next');
  expect(marked()).toContain('round 0');
});
