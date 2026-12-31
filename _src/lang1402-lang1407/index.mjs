export const academicEnglish = {
  title: 'LANG1402-LANG1407',
  subtitle: 'Academic English for university and engineering',
  icon: 'languages',
  course: {
    directory: new URL('./', import.meta.url),
    style: 'lang.css',
    shortcuts: ['proposal', 'presentation'],
    groups: [
      ['Academic communication', [
        ['discussion', 'Discussion and teamwork'],
        ['argument', 'Building an argument'],
        ['sources', 'Using sources'],
      ]],
      ['Engineering communication', [
        ['ethics', 'Ethical decisions'],
        ['proposal', 'Proposal writing'],
        ['presentation', 'Presentations and Q&A'],
      ]],
    ],
  },
};
