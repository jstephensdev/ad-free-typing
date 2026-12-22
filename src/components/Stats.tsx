import ProgressBar from 'react-bootstrap/ProgressBar';
import { useAppSelector } from '../hooks/useReduxHooks';
import {
  selectAccuracy,
  selectErrorRate,
  selectProgress,
  selectWpm
} from '../store/roundSelectors';
import { Timer } from './Timer';

export const Stats = (): JSX.Element => {
  const wpm = useAppSelector(selectWpm);
  const acc = useAppSelector(selectAccuracy);
  const errorRate = useAppSelector(selectErrorRate);
  const progress = useAppSelector(selectProgress);

  return (
    <section className="stats">
      <div className="stat-tiles">
        <div className="stat-tile">
          <span className="stat-label">Duration</span>
          <Timer />
        </div>
        <div className="stat-tile">
          <span className="stat-label">WPM</span>
          <span className="wpm">{wpm}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Accuracy</span>
          <span className="acc">{`${acc}%`}</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">Error rate</span>
          <span className="error-rate">{`${errorRate}%`}</span>
        </div>
      </div>
      <ProgressBar now={progress} aria-label="Round progress" />
    </section>
  );
};
