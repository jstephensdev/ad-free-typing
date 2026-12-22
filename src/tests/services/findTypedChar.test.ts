import { findTypedChar } from '../../services/findTypedChar';

test.each([
  ['the first character', '', 'a', 'a'],
  ['a character at the end', 'ab', 'abc', 'c'],
  ['a character in the middle', 'ac', 'abc', 'b'],
  ['a repeated character', 'aa', 'aaa', 'a'],
  ['a space', 'ab', 'ab ', ' '],
  ['a space that also corrects the word', 'tensr', 'tense ', ' '],
  ['a hyphen that joins the one before it', 'a-', 'a—', '—'],
  ['deleted text', 'abc', 'ab', ''],
  ['no change', 'abc', 'abc', ''],
  ['a swiped word', 'one ', 'one tense', ''],
  ['a suggested word', 'te', 'tense ', '']
])('reads %s', (_, previous, next, typed) => {
  expect(findTypedChar(previous, next)).toBe(typed);
});
