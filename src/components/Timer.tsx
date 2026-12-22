import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { currentTime } from '../services/currentTime';
import { formatDuration } from '../services/formatDuration';

export const Timer = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const startTime = useAppSelector((state) => state.stats.startTime);
  const [duration, setDuration] = useState('00.00');

  useEffect(() => {
    let interval: any;
    if (startTime > 0) {
      interval = setInterval(() => {
        setDuration(formatDuration(currentTime() - startTime));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, dispatch]);

  return <span className="duration">{`${startTime === 0 ? '00:00' : duration}`}</span>;
};
