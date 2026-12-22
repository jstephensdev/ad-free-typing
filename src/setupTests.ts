// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

export const mockFakerText = vi.fn();
export const mockFakerWords = vi.fn();
export const mockFakerAlphaNumeric = vi.fn();
export const mockFakerNumbers = vi.fn();
export const mockPhrases = vi.fn();

vi.mock('./services/text', () => {
  return {
    fakerText: mockFakerText,
    fakerWords: mockFakerWords,
    fakerAlphaNumeric: mockFakerAlphaNumeric,
    fakerNumbers: mockFakerNumbers,
    phrases: mockPhrases
  };
});

mockFakerText.mockReturnValue('fakerText');
mockFakerWords.mockReturnValue('fakerWords');
mockFakerAlphaNumeric.mockReturnValue('fak3rAlphaNum3ric');
mockFakerNumbers.mockReturnValue('1234 1234');
mockPhrases.mockImplementation((flag) => (flag === 'easy' ? 'test test test' : 'Text, test!'));

export const mockHref = vi.fn();
export const mockPathname = vi.fn();

Object.defineProperty(window, 'location', {
  value: {
    get href() {
      return mockHref();
    },
    get pathname() {
      return mockPathname();
    }
  }
});

mockHref.mockReturnValue('http://localhost/');
mockPathname.mockReturnValue('/');
