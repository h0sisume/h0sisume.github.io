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
    attribution: 'Study notes based on HKUST COMP2011, Spring 2025. Lecture material by Cecia Chan, Cindy Li, Brian Mak and Linping Yuan, with the course tutorials and language comparison sheets.',
    groups: [
      ['Foundations', [
        ['programs', 'Programs and types', 'Introduction · C++ Basics I, pp. 1–27 · C++ Basics II, pp. 1–11, 18–22'],
        ['expressions', 'Expressions and conversions', 'C++ Basics I, pp. 28–38 · C++ Basics II, pp. 12–28'],
        ['control', 'Decisions and loops', 'Program Flow Control I & II · Examples on C++ Basics and Controls · Tutorial 2 · Java and Python comparisons'],
        ['streams', 'Streams and file I/O', 'File I/O · Tutorial 3'],
      ]],
      ['Functions', [
        ['functions', 'Functions and references', 'Functions I & III · Java and Python comparisons'],
        ['scope', 'Scope and compilation', 'Scope · Separate Compilation · Tutorial 6'],
        ['recursion', 'Recursion and search', 'Function II, Recursion · Tutorial 5'],
      ]],
      ['Data and memory', [
        ['arrays', 'Arrays and C strings', 'Array, pp. 1–42'],
        ['records', 'Records and structs', 'Structure, pp. 1–21'],
        ['pointers', 'Pointers and indirection', 'Pointers & Dynamic Data, pp. 1–34, 94–102'],
        ['storage', 'Dynamic storage', 'Pointers & Dynamic Data, pp. 35–49, 71–93'],
        ['lists', 'Linked lists and trees', 'Pointers & Dynamic Data, pp. 50–70, 103–107'],
      ]],
      ['Objects and libraries', [
        ['classes', 'Classes and object lifetime', 'C++ Class, pp. 1–44'],
        ['queues', 'Stacks and queues', 'Data Structures, Stack & Queue'],
        ['strings', 'The string class', 'C++ String Class · Tutorial 8'],
        ['cpp11', 'C++11 in practice', 'Some New Features in C++11'],
      ]],
      ['Workshop', [
        ['debugging', 'Building and debugging', 'Tutorial 1, VS Code · Tutorial 4, Linux and SSH · Tutorial 7, Debugging'],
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
