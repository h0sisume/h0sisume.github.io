export const comp1021 = {
  title: 'COMP1021',
  subtitle: 'Introduction to Computer Science with Python',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'turtle.svg',
    script: 'comp1021.js',
    attribution: 'Study notes for HKUST COMP1021, Introduction to Computer Science, Fall 2024. Based on eight selected lecture decks by David Rossiter, Gibson Lam and Leo Tsui. References use the original slide numbers.',
    groups: [
      ['Python foundations', [
        ['python', 'The Python shell and scripts', '04 · Beginning to Program Python · slides 1–17'],
        ['operators', 'Numbers and sequences', '62 · More on Operators · slides 3–4, 10–13, 16–20 · 64 · Dictionaries · slide 3'],
        ['conditions', 'Conditions and precedence', '62 · More on Operators · slides 5–9, 14–23'],
        ['patterns', 'Repeating patterns', '15 · Handling Repeating Patterns · slides 1–11'],
      ]],
      ['Data and graphics', [
        ['dictionaries', 'Dictionaries', '64 · Dictionaries · slides 1–22'],
        ['colours', 'RGB colours', '54 · Understanding Colours · slides 1–11, 15–17'],
        ['events', 'Turtle drag events', '54 · Understanding Colours · slides 7–17'],
      ]],
      ['Text and files', [
        ['records', 'Text and records', '60 · Text and File Handling · slides 1–10, 16–17, 20–23'],
        ['files', 'Saving and restoring', '60 · Text and File Handling · slides 11–25'],
      ]],
      ['Modelling behaviour', [
        ['states', 'State diagrams', '70 · State Diagrams · slides 1–11'],
        ['classes', 'Classes and objects', '74 · Objects · slides 1–20'],
        ['board', 'Drawing a chessboard', '74 · Objects · slides 21–30 · 15 · Handling Repeating Patterns · slides 3–8'],
      ]],
    ],
    demos: {
      'Finding a position in a cycle': 'cycle',
      'Clamping a coordinate': 'rgb',
      'Reading a row in stages': 'record',
      'Tracing a guarded transition': 'machine',
      'Building the board in order': 'chess',
    },
  },
};
