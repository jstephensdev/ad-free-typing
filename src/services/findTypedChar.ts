// Finds the one character that was typed between two values of a text field. Returns an empty
// string for deleted text, and for swiped, suggested or pasted words, which aren't typed.
export const findTypedChar = (previous: string, next: string): string => {
  const shortest = Math.min(previous.length, next.length);
  let start = 0;
  while (start < shortest && previous[start] === next[start]) {
    start++;
  }
  let end = 0;
  while (end < shortest - start && previous.at(-1 - end) === next.at(-1 - end)) {
    end++;
  }

  const added = next.slice(start, next.length - end);
  const removedCount = previous.length - end - start;

  // the space bar can also correct the word before it
  if (removedCount > 0 && added.length > 1 && added.endsWith(' ')) {
    return ' ';
  }
  return added.length === 1 ? added : '';
};
