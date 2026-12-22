export const formatTimestamp = (ms: number): string => {
  const date = new Date(ms);
  const day = `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  return `${day} ${date.toLocaleTimeString('en-US')}`;
};
