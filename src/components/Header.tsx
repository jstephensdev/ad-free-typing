import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { startNewRound } from '../store/roundActions';
import { goTo } from '../store/navigation';
import { Icon } from './Icon';

export const Header = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const pathname = useAppSelector((state) => state.routing.pathname);

  return (
    <header className="app-header">
      <button className="title" onClick={() => dispatch(goTo('/'))}>
        Ad Free Typing
      </button>
      <div className="header-buttons">
        <button
          title="View Recent Stats"
          className="ionIcon"
          onClick={() =>
            pathname === '/recentStats' ? dispatch(goTo('/')) : dispatch(goTo('/recentStats'))
          }
          data-testid="view-recent-stats"
        >
          <Icon name="stats-chart" size="1.5rem" />
        </button>
        <button
          title="New Round"
          className="ionIcon"
          onClick={() => dispatch(startNewRound())}
          data-testid="new-round"
        >
          <Icon name="refresh-outline" size="1.75rem" />
        </button>
        <a
          title="Github Repo Link"
          href="https://github.com/jstephensdev/ad-free-typing"
          target="_blank"
          rel="noreferrer"
          className="ionIcon"
          data-testid="github"
        >
          <Icon name="logo-github" size="1.75rem" />
        </a>
      </div>
    </header>
  );
};
