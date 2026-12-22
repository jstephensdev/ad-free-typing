// localStorage can throw when storage is blocked or full, or in some private modes
export const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStorage = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // the app keeps working, the value just isn't saved
  }
};
