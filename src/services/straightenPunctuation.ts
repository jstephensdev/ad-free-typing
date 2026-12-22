const straight: Record<string, string> = {
  '‘': "'",
  '’': "'",
  '“': '"',
  '”': '"',
  '–': '-',
  '—': '-',
  '…': '.',
  '\u00a0': ' '
};

// phones can replace typed punctuation with characters that the texts don't use
export const straightenPunctuation = (char: string): string => straight[char] ?? char;
