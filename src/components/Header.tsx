import IonIcon from '@reacticons/ionicons';
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { startNewRound } from '../store/roundActions';
import { setUrl } from '../store/slices/routingSlice';

export const Header = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const pathname = useAppSelector((state) => state.routing.pathname);

  return (
    <header className="app-header">
      <button className="title" onClick={() => dispatch(setUrl('/'))}>
        Ad Free Typing
      </button>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          title="View Recent Stats"
          className="ionIcon"
          onClick={() =>
            pathname === '/recentStats' ? dispatch(setUrl('/')) : dispatch(setUrl('/recentStats'))
          }
          data-testid="view-recent-stats"
        >
          <IonIcon
            aria-hidden="true"
            style={{ height: '1.6rem', width: '1.6rem' }}
            name="stats-chart"
            size="large"
          />
        </button>
        <button
          title="New Round"
          className="ionIcon"
          onClick={() => dispatch(startNewRound())}
          data-testid="new-round"
        >
          <IonIcon aria-hidden="true" name="arrow-back-circle-outline" size="large" />
        </button>
        <a
          href="https://github.com/jstephensdev/ad-free-typing"
          target="_blank"
          rel="noreferrer"
          className="ionIcon"
          data-testid="github"
        >
          <IonIcon title="Github Repo Link" name="logo-github" size="large" />
        </a>
      </div>
    </header>
  );
};
