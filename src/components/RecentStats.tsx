import { Dropdown } from 'react-bootstrap';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { startNewRound } from '../store/roundActions';
import { RecentStat, removeAllStats } from '../store/slices/statsSlice';
import { Icon } from './Icon';

interface SortOption {
  label: string;
  // the rounds are already saved from most to least recent
  compare?: (a: RecentStat, b: RecentStat) => number;
}

const defaultSort: SortOption = { label: 'Recent to Least Recent' };

const sortOptions: SortOption[] = [
  defaultSort,
  { label: 'Accuracy (Lowest to Highest)', compare: (a, b) => Number(a.acc) - Number(b.acc) },
  { label: 'Accuracy (Highest to Lowest)', compare: (a, b) => Number(b.acc) - Number(a.acc) },
  { label: 'WPM (Lowest to Highest)', compare: (a, b) => Number(a.wpm) - Number(b.wpm) },
  { label: 'WPM (Highest to Lowest)', compare: (a, b) => Number(b.wpm) - Number(a.wpm) }
];

const itemsPerPage = 9;

export const RecentStats = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const recentStats = useAppSelector((state) => state.stats.recentStats);
  const [sort, setSort] = useState(defaultSort);
  const [currentPage, setCurrentPage] = useState(1);

  const stats = sort.compare ? [...recentStats].sort(sort.compare) : recentStats;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = stats.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(stats.length / itemsPerPage);

  const changeSort = (option: SortOption) => {
    setSort(option);
    setCurrentPage(1);
  };

  const clearStats = () => {
    if (window.confirm('Clear all Stats')) {
      dispatch(removeAllStats());
      changeSort(defaultSort);
    }
  };

  const renderStats = () => {
    return currentItems.map((stat, index) => (
      <article
        key={index}
        className={stat === recentStats[0] ? 'round-card most-recent-stat' : 'round-card'}
      >
        <header>
          <span className="mode">{stat.mode}</span>
          <span className="round-date">{stat.timeDateStamp}</span>
        </header>
        <div className="round-values">
          <div>
            <span className="stat-label">WPM</span>
            <span className="wpm">{stat.wpm}</span>
          </div>
          <div>
            <span className="stat-label">Accuracy</span>
            <span className="acc">{stat.acc}%</span>
          </div>
          <div>
            <span className="stat-label">Duration</span>
            <span className="duration">{stat.duration}</span>
          </div>
          <div>
            <span className="stat-label">Error rate</span>
            <span className="error-rate">{stat.errorRate}%</span>
          </div>
        </div>
      </article>
    ));
  };

  return (
    <>
      <div className="stat-functions">
        <button className="pill-button primary" onClick={() => dispatch(startNewRound())}>
          <Icon name="refresh-outline" size="1.25rem" />
          New Round
        </button>
        {stats.length > 1 ? (
          <Dropdown>
            <Dropdown.Toggle variant="none" id="dropdown-basic" className="pill-button">
              Sort By
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {sortOptions.map((option) => (
                <Dropdown.Item
                  key={option.label}
                  onClick={() => changeSort(option)}
                  className={option === sort ? 'active' : ''}
                >
                  {option.label}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          ''
        )}
        {stats.length ? (
          <button className="pill-button danger" onClick={clearStats}>
            <Icon name="close-circle-outline" size="1.25rem" />
            Clear All Rounds
          </button>
        ) : (
          ''
        )}
      </div>
      {stats.length ? (
        <div className="round-cards">{renderStats()}</div>
      ) : (
        <div className="no-rounds">Complete a round</div>
      )}
      {stats.length ? (
        <div className="pagination">
          <button
            className="pill-button"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="pill-button"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      ) : (
        ''
      )}
    </>
  );
};
