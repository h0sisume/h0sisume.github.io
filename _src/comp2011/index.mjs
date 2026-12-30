// The short labels fit the sidebar. The full chapter titles live in Markdown.
// IDs are permanent URLs. Keep them stable when renaming a chapter.
export const comp2011 = {
  title: 'COMP2011',
  subtitle: 'Programming with C++',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'cpp.svg',
    script: 'demos.js',
    groups: [
      ['Foundations', [
        ['programs', 'Programs and types'],
        ['expressions', 'Expressions and conversions'],
        ['control', 'Decisions and loops'],
        ['streams', 'Streams and file I/O'],
      ]],
      ['Functions', [
        ['functions', 'Functions and references'],
        ['scope', 'Scope and compilation'],
        ['recursion', 'Recursion and search'],
      ]],
      ['Data and memory', [
        ['arrays', 'Arrays and C strings'],
        ['records', 'Records and structs'],
        ['pointers', 'Pointers and indirection'],
        ['storage', 'Dynamic storage'],
        ['lists', 'Linked lists and trees'],
      ]],
      ['Objects and libraries', [
        ['classes', 'Classes and object lifetime'],
        ['queues', 'Stacks and queues'],
        ['strings', 'The string class'],
        ['cpp11', 'C++11 in practice'],
      ]],
      ['Workshop', [
        ['debugging', 'Building and debugging'],
      ]],
    ],
    // Add optional demonstrations after these Markdown subsections.
    demos: {
      'Bits, bytes and basic types': 'byte',
      'Binary search on a sorted array': 'binary',
      'Read one level at a time': 'pointers',
      'Trace the wraparound': 'queue',
    },
  },
};
