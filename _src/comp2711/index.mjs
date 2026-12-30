export const comp2711 = {
  title: 'COMP2711',
  subtitle: 'Discrete Mathematical Tools for Computer Science',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'discrete.svg',
    script: 'comp2711.js',
    style: 'comp2711.css',
    math: true,
    groups: [
      ['Logic and proof', [
        ['orientation', 'Why discrete mathematics matters'],
        ['propositions', 'Propositions and logical equivalence'],
        ['predicates', 'Predicates and quantifiers'],
        ['proofs', 'Inference rules and proof techniques'],
      ]],
      ['Sets and number theory', [
        ['sets', 'Sets, functions and cardinality'],
        ['modular', 'Divisibility and modular arithmetic'],
        ['gcd', 'GCDs, inverses and the Chinese remainder theorem'],
        ['crypto', 'Cryptography and one-way functions'],
      ]],
      ['Algorithms and recursion', [
        ['algorithms', 'Algorithm analysis and asymptotic growth'],
        ['induction', 'Mathematical induction'],
        ['recursion', 'Recurrences and recursive algorithms'],
      ]],
      ['Counting', [
        ['counting', 'The basic counting principles'],
        ['combinations', 'Permutations and combinations'],
        ['binomial', 'Binomial coefficients and identities'],
        ['inclusion-exclusion', 'Inclusion-exclusion and derangements'],
      ]],
      ['Probability', [
        ['probability', 'Probability models and independence'],
        ['conditional', 'Conditional probability and Bayes’ theorem'],
        ['random-variables', 'Random variables, expectation and variance'],
      ]],
      ['Graph theory', [
        ['graphs', 'Graphs, paths and traversals'],
      ]],
    ],
    demos: {
      'Testing a promise': 'implication',
      'Choosing a team with one designated member': 'pascal',
      'Counting visitors at two stalls': 'overlap',
      'Finding a shortest route with a queue': 'breadth',
    },
  },
};
