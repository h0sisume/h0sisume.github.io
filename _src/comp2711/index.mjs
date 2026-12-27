export const comp2711 = {
  title: 'COMP2711',
  subtitle: 'Discrete Mathematical Tools for Computer Science',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'discrete.svg',
    math: true,
    attribution: 'Study notes for HKUST COMP2711, Discrete Mathematical Tools for Computer Science. Based on Lectures 0-18. The explanations and examples have been reorganized and rewritten as a connected reference.',
    groups: [
      ['Logic and proof', [
        ['orientation', 'Why discrete mathematics matters', 'Lecture 0 Introduction'],
        ['propositions', 'Propositions and logical equivalence', 'Lecture 1 Propositional Logic'],
        ['predicates', 'Predicates and quantifiers', 'Lecture 2 Predicate Logic'],
        ['proofs', 'Inference rules and proof techniques', 'Lecture 3 Inference and Proofs'],
      ]],
      ['Sets and number theory', [
        ['sets', 'Sets, functions and cardinality', 'Lecture 4 Sets and Functions'],
        ['modular', 'Divisibility and modular arithmetic', 'Lecture 5 Modular Arithmetic'],
        ['gcd', 'GCDs, inverses and the Chinese remainder theorem', 'Lecture 6 GCDs and Congruences'],
        ['crypto', 'Cryptography and one-way functions', 'Lecture 7 Cryptography'],
      ]],
      ['Algorithms and recursion', [
        ['algorithms', 'Algorithm analysis and asymptotic growth', 'Lecture 8 Analysis of Algorithms'],
        ['induction', 'Mathematical induction', 'Lecture 9 Induction'],
        ['recursion', 'Recurrences and recursive algorithms', 'Lecture 10 Recursion'],
      ]],
      ['Counting', [
        ['counting', 'The basic counting principles', 'Lecture 11 Counting'],
        ['combinations', 'Permutations and combinations', 'Lecture 12 Combinations'],
        ['binomial', 'Binomial coefficients and identities', 'Lecture 13 Binomial'],
        ['inclusion-exclusion', 'Inclusion-exclusion and derangements', 'Lecture 14 Inclusion-Exclusion'],
      ]],
      ['Probability', [
        ['probability', 'Probability models and independence', 'Lecture 15 Probability'],
        ['conditional', 'Conditional probability and Bayes’ theorem', 'Lecture 16 Conditional Probability'],
        ['random-variables', 'Random variables, expectation and variance', 'Lecture 17 Random Variables'],
      ]],
      ['Graph theory', [
        ['graphs', 'Graphs, paths and traversals', 'Lecture 18 Graphs'],
      ]],
    ],
  },
};
