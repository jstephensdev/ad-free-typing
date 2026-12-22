import { useEffect, useState } from 'react';
import { useAppSelector } from '../hooks/useReduxHooks';
import { currentTime } from '../services/currentTime';
import { formatDuration } from '../services/formatDuration';

export const Timer = (): JSX.Element => {
  const startTime = useAppSelector((state) => state.stats.startTime);
  const [now, setNow] = useState(currentTime);

  useEffect(() => {
    if (startTime === 0) {
      return;
    }
    const update = () => setNow(currentTime());
    const interval = setInterval(update, 1000);
    // browsers slow down intervals while the page is hidden
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
    };
  }, [startTime]);

  // now is older than startTime until the first tick of a round
  const elapsed = startTime === 0 ? 0 : Math.max(0, now - startTime);

  return <span className="duration">{formatDuration(elapsed)}</span>;
};
