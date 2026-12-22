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
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          title="View Recent Stats"
          className="ionIcon"
          onClick={() =>
            pathname === '/recentStats' ? dispatch(goTo('/')) : dispatch(goTo('/recentStats'))
          }
          data-testid="view-recent-stats"
        >
          <Icon name="stats-chart" size="1.6rem" />
        </button>
        <button
          title="New Round"
          className="ionIcon"
          onClick={() => dispatch(startNewRound())}
          data-testid="new-round"
        >
          <Icon name="arrow-back-circle-outline" />
        </button>
        <a
          title="Github Repo Link"
          href="https://github.com/jstephensdev/ad-free-typing"
          target="_blank"
          rel="noreferrer"
          className="ionIcon"
          data-testid="github"
        >
          <Icon name="logo-github" />
        </a>
        {/* a new tab, so that reading it doesn't interrupt a round */}
        <a href="/credits.html" target="_blank" rel="noreferrer" className="credits-link">
          Credits and licenses <span className="visually-hidden">(opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
};
