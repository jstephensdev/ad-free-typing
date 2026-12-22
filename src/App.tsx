import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Main } from './components/Main';
import { RecentStats } from './components/RecentStats';
import ErrorBoundary from './components/ErrorBoundary';
import { useAppDispatch, useAppSelector } from './hooks/useReduxHooks';
import { setUrl } from './store/slices/routingSlice';

export const App = () => {
  const dispatch = useAppDispatch();
  const pathname = useAppSelector((state) => state.routing.pathname);
  let component;

  // the browser's back and forward buttons change the address without reloading the app
  useEffect(() => {
    const showCurrentPage = () => {
      dispatch(setUrl(window.location.pathname));
    };
    window.addEventListener('popstate', showCurrentPage);
    return () => window.removeEventListener('popstate', showCurrentPage);
  }, [dispatch]);

  if (pathname === '/') {
    component = <Main />;
  } else if (pathname === '/recentStats') {
    component = <RecentStats />;
  } else {
    component = <div>404</div>;
  }

  return (
    <ErrorBoundary>
      <Header />
      <main className="app">{component}</main>
      <Footer />
    </ErrorBoundary>
  );
};
