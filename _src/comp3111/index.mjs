export const comp3111 = {
  title: 'COMP3111',
  subtitle: 'Software Engineering',
  icon: 'terminal',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'branches.svg',
    script: 'comp3111.js',
    style: 'comp-labs.css',
    math: true,
    groups: [
      ['Development processes', [
        ['engineering', 'Software engineering and complexity'],
        ['process', 'Life cycles and process models'],
        ['agile', 'Agile, XP, Scrum and the Unified Process'],
      ]],
      ['UML and domain models', [
        ['uml', 'UML views, classes and objects'],
        ['links', 'Associations and multiplicities'],
        ['generalization', 'Generalization and constraints'],
      ]],
      ['Requirements', [
        ['capture', 'Elicitation and domain modelling'],
        ['actors', 'Actors, use cases and scenarios'],
        ['flows', 'Basic and alternative flows'],
        ['validation', 'Quality requirements and validation'],
      ]],
      ['Analysis and design', [
        ['architecture', 'Architectural styles and trade-offs'],
        ['collaborations', 'Boundary, control and entity classes'],
        ['principles', 'Cohesion, coupling and SOLID'],
        ['states', 'State machines and guards'],
        ['regions', 'Composite states and concurrency'],
      ]],
      ['Design patterns', [
        ['behaviour', 'Strategy, Observer and Mediator'],
        ['structure', 'Proxy, Bridge, Singleton and factories'],
        ['antipatterns', 'Pattern selection and antipatterns'],
      ]],
      ['Implementation and change', [
        ['contracts', 'Defensive programming and assertions'],
        ['refactoring', 'Code review, refactoring and debugging'],
        ['configuration', 'Configuration and release management'],
      ]],
      ['Testing', [
        ['test-design', 'Test planning and revealing subdomains'],
        ['paths', 'White-box testing and basis paths'],
        ['partitions', 'Black-box tests and regression'],
        ['integration', 'Unit, integration and acceptance tests'],
      ]],
      ['Quality assurance', [
        ['quality', 'Standards, reviews and maturity models'],
        ['metrics', 'Design metrics and Halstead measures'],
      ]],
      ['Project management', [
        ['planning', 'Project plans, risks and tracking'],
        ['estimates', 'Estimation and function points'],
        ['schedule', 'PERT, slack and the critical path'],
      ]],
    ],
    demos: {
      'Who can borrow which camera': 'loanLinks',
      'Following a camera through the desk': 'loanState',
      'Four paths through two decisions': 'pathSuite',
      'Sizing the loan service': 'functionPoints',
      'When a shorter task changes the deadline': 'criticalPath',
    },
  },
};
