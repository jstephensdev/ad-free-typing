import IonIcon from '@reacticons/ionicons';
import { Button, ListGroup, Card, Dropdown } from 'react-bootstrap';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { startNewRound } from '../store/roundActions';
import { RecentStat, removeAllStats } from '../store/slices/statsSlice';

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
      <Card
        key={index}
        style={{
          width: '18rem',
          margin: '1rem 1rem auto auto',
          float: 'left'
        }}
        className={stat === recentStats[0] ? 'most-recent-stat' : ''}
      >
        <Card.Header>
          <p>{stat?.timeDateStamp}</p>
        </Card.Header>
        <ListGroup variant="flush">
          <ListGroup.Item>
            <span>Option: </span>
            <span className="mode">{stat?.mode}</span>
          </ListGroup.Item>
          <ListGroup.Item>
            <span>Duration: </span>
            <span className="duration">{stat?.duration}</span>
          </ListGroup.Item>
          <ListGroup.Item>
            <span>WPM: </span>
            <span className="wpm">{stat?.wpm}</span>
          </ListGroup.Item>
          <ListGroup.Item>
            <span>ACC: </span>
            <span className="acc">{stat?.acc}%</span>
          </ListGroup.Item>
          <ListGroup.Item>
            <span>Error Rate: </span>
            <span className="error-rate">{stat?.errorRate}%</span>
          </ListGroup.Item>
        </ListGroup>
      </Card>
    ));
  };

  return (
    <>
      <div className="statFunctions">
        <Button variant="flush" onClick={() => dispatch(startNewRound())}>
          <div className="ionIcon">
            <IonIcon
              title="New Round"
              name="arrow-back-circle-outline"
              size="large"
              data-testid="new-text-reset"
            />
            <p>New Round</p>
          </div>
        </Button>
        {stats.length > 1 ? (
          <Dropdown>
            <Dropdown.Toggle variant="secondary" id="dropdown-basic" style={{ margin: '20px' }}>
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
          <Button variant="flush" onClick={clearStats}>
            <div className="clear">
              <IonIcon name="close-circle-outline" size="large" data-testid="reset" />
              <p>Clear All Rounds</p>
            </div>
          </Button>
        ) : (
          ''
        )}
      </div>
      <div className="statsContainer">
        {stats.length ? renderStats() : <div>Complete a round</div>}
      </div>
      {stats.length ? (
        <div className="pagination">
          <span style={{ marginRight: '10px' }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            style={{ marginRight: '10px' }}
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <button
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
