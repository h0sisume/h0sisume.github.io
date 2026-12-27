export const math2421 = {
  title: 'MATH2421',
  subtitle: 'Probability Theory',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'probability.svg',
    math: true,
    attribution: 'Study notes for MATH2421, Probability Theory. Based on Lectures 1–8. The explanations and examples have been reorganized and rewritten as a connected reference.',
    groups: [
      ['Counting and probability models', [
        ['counting', 'Counting principles', 'Lecture 1 · §1.2'],
        ['permutations', 'Permutations and arrangements', 'Lecture 1 · §1.3'],
        ['combinations', 'Combinations and binomial identities', 'Lecture 1 · §1.4'],
        ['multinomial', 'Multinomial coefficients and integer solutions', 'Lecture 1 · §§1.5–1.6'],
        ['events', 'Sample spaces and events', 'Lecture 2 · §§2.2–2.3'],
        ['axioms', 'Probability axioms and properties', 'Lecture 2 · §§2.4–2.6'],
      ]],
      ['Conditional probability', [
        ['conditional', 'Conditional probability and multiplication', 'Lecture 3 · §3.2'],
        ['bayes', 'Total probability and Bayes’ theorem', 'Lecture 3 · §§3.3–3.4'],
        ['independence', 'Independence and Bernoulli trials', 'Lecture 3 · §3.5'],
      ]],
      ['Random variables', [
        ['random-variables', 'Random variables, pmfs and CDFs', 'Lecture 4 · §§4.1–4.2'],
        ['expectation', 'Expectation, moments and variance', 'Lecture 4 · §§4.3–4.5'],
        ['discrete-distributions', 'Discrete distributions', 'Lecture 4 · §§4.6–4.9'],
        ['continuous', 'Continuous random variables', 'Lecture 5 · §§5.1–5.2'],
        ['continuous-distributions', 'Continuous distributions', 'Lecture 5 · §§5.3–5.9'],
        ['transformations', 'Functions of continuous random variables', 'Lecture 5 · §5.10'],
      ]],
      ['Joint distributions', [
        ['joint', 'Joint distributions and marginals', 'Lecture 6 · §6.1'],
        ['joint-independence', 'Independence, sums and convolution', 'Lecture 6 · §§6.2–6.3'],
        ['joint-conditional', 'Conditional distributions and transformations', 'Lecture 6 · §§6.4–6.7'],
      ]],
      ['Expectation and limits', [
        ['covariance', 'Covariance, correlation and sums', 'Lecture 7 · §§7.1–7.2'],
        ['conditional-expectation', 'Conditional expectation and variance', 'Lecture 7 · §§7.3–7.4'],
        ['mgf', 'Moment generating functions', 'Lecture 7 · §§7.5–7.6'],
        ['joint-mgf', 'Joint moment generating functions', 'Lecture 7 · §7.6'],
        ['limits', 'Markov, Chebyshev and the law of large numbers', 'Lecture 8 · §8.1'],
        ['clt', 'Central limit theorem and approximations', 'Lecture 8 · §8.2'],
      ]],
    ],
  },
};
