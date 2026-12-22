export interface Key {
  // a pair is the shifted character, then the unshifted one
  name: [string, string] | string;
  // the reported key, if it isn't the name
  key?: string;
  // compared to a letter key
  width?: number;
}

const characterKeys = (names: Key['name'][]): Key[] => names.map((name) => ({ name }));

export const KeyboardRows: Key[][] = [
  [
    ...characterKeys([
      ['~', '`'],
      ['!', '1'],
      ['@', '2'],
      ['#', '3'],
      ['$', '4'],
      ['%', '5'],
      ['^', '6'],
      ['&', '7'],
      ['*', '8'],
      ['(', '9'],
      [')', '0'],
      ['_', '-'],
      ['+', '=']
    ]),
    { name: 'Backspace', width: 2 }
  ],
  [
    { name: 'Tab', width: 1.5 },
    ...characterKeys(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', ['{', '['], ['}', ']']]),
    { name: ['|', '\\'], width: 1.5 }
  ],
  [
    { name: 'Caps', key: 'CapsLock', width: 1.75 },
    ...characterKeys(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', [':', ';'], ['"', "'"]]),
    { name: 'Enter', width: 2.25 }
  ],
  [
    { name: 'Shift', width: 2.25 },
    ...characterKeys(['z', 'x', 'c', 'v', 'b', 'n', 'm', ['<', ','], ['>', '.'], ['?', '/']]),
    { name: 'Shift', width: 2.75 }
  ],
  [
    { name: 'Ctrl', key: 'Control', width: 1.5 },
    { name: 'Alt', width: 1.5 },
    { name: 'Space', key: ' ', width: 9 },
    { name: 'Alt', width: 1.5 },
    { name: 'Ctrl', key: 'Control', width: 1.5 }
  ]
];
