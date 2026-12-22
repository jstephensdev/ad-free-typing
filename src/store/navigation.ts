import { setUrl } from './slices/routingSlice';
import type { AppThunk } from './store';

// opens a page of the app and adds it to the browser's history
export const goTo =
  (pathname: string): AppThunk =>
  (dispatch) => {
    if (pathname !== window.location.pathname) {
      window.history.pushState(null, '', pathname);
    }
    dispatch(setUrl(pathname));
  };
