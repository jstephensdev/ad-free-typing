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
      <div style={{ marginBottom: '10px', marginTop: '20px' }}>
        <span>
          {`Duration: `} &nbsp; <Timer />
        </span>

        <span>
          {` | WPM:`} &nbsp;
          <span className="wpm">{`${wpm}`}</span>
        </span>

        <span>
          {` | ACC: `} &nbsp;
          <span className="acc">{`${acc}%`}</span>
        </span>
        <span>
          {` | Error Rate: `} &nbsp;
          <span className="error-rate">{`${errorRate}%`}</span>
        </span>
      </div>
      <ProgressBar variant="success" now={progress} />
    </section>
  );
};
