export const comp1021 = {
  title: 'COMP1021',
  subtitle: 'Introduction to Computer Science with Python',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'turtle.svg',
    script: 'comp1021.js',
    groups: [
      ['Python foundations', [
        ['python', 'The Python shell and scripts'],
        ['operators', 'Numbers and sequences'],
        ['conditions', 'Conditions and precedence'],
        ['patterns', 'Repeating patterns'],
      ]],
      ['Data and graphics', [
        ['dictionaries', 'Dictionaries'],
        ['colours', 'RGB colours'],
        ['events', 'Turtle drag events'],
      ]],
      ['Text and files', [
        ['records', 'Text and records'],
        ['files', 'Saving and restoring'],
      ]],
      ['Modelling behaviour', [
        ['states', 'State diagrams'],
        ['classes', 'Classes and objects'],
        ['board', 'Drawing a chessboard'],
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
