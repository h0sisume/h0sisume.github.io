export const cantonese = {
  title: 'Cantonese',
  subtitle: '廣東話 · Hong Kong Cantonese for beginners',
  icon: 'languages',
  course: {
    directory: new URL('./', import.meta.url),
    vocabulary: 'yue-Hant-HK',
    style: 'vocabulary.css',
    script: 'vocabulary.js',
    shortcuts: ['practice', 'vocabulary'],
    groups: [
      ['Sound and script', [
        ['start', 'First conversation'],
        ['tones', 'Six tones'],
        ['initials', 'Initials and variation'],
        ['finals', 'Vowels and endings'],
      ]],
      ['Meeting people', [
        ['names', 'Names and origins'],
        ['numbers', 'Numbers and phones'],
        ['questions', 'Questions and ability'],
        ['calendar', 'Dates and duration'],
        ['routine', 'Clocks and routines'],
      ]],
      ['Getting around', [
        ['ordering', 'At the café'],
        ['tea', 'Dim sum and the bill'],
        ['transport', 'On the move'],
        ['directions', 'Finding your way'],
      ]],
      ['Life in Hong Kong', [
        ['interests', 'Interests and outings'],
        ['plans', 'Making plans'],
        ['clothes', 'Colours and fit'],
        ['shopping', 'Prices and payment'],
        ['health', 'Feeling unwell'],
      ]],
      ['Independent study', [
        ['writing', 'Messages and register'],
        ['practice', 'Practice and answers'],
        ['vocabulary', 'Vocabulary'],
      ]],
    ],
  },
};
