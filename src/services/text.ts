import { faker } from '@faker-js/faker';

export const fakerText = (): string => faker.lorem.paragraph();

export const fakerWords = (x: number): string => {
  const words: Array<string> = [];
  for (let i = 0; i < 30; i++) {
    words.push(faker.word.adjective(x));
  }
  return words.join(' ');
};

export const fakerNumbers = (x: number): string => {
  const numbers: Array<string> = [];
  for (let i = 0; i < 30; i++) {
    numbers.push(faker.string.numeric({ length: x, allowLeadingZeros: false }));
  }
  return numbers.join(' ');
};

export const fakerAlphaNumeric = (x: number): string => {
  const alphaNumericStrings: Array<string> = [];
  for (let i = 0; i < 30; i++) {
    alphaNumericStrings.push(faker.string.alphanumeric({ length: x, casing: 'lower' }));
  }
  return alphaNumericStrings.join(' ');
};

export const phrases = (flag = 'default'): string => {
  const phraseStrings: Array<string> = [];
  for (let i = 0; i < 2; i++) {
    phraseStrings.push(faker.hacker.phrase());
  }
  const removingSpecialChars = phraseStrings
    .join(' ')
    .toLowerCase()
    .replace(/[^a-zA-Z ]/g, '');
  return flag === 'easy' ? removingSpecialChars : phraseStrings.join(' ');
};
