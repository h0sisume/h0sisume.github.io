export const math2421 = {
  title: 'MATH2421',
  subtitle: 'Probability Theory',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'probability.svg',
    math: true,
    script: 'math2421.js',
    groups: [
      ['Counting and probability models', [
        ['counting', 'Counting principles'],
        ['permutations', 'Permutations and arrangements'],
        ['combinations', 'Combinations and binomial identities'],
        ['multinomial', 'Multinomial coefficients and integer solutions'],
        ['events', 'Sample spaces and events'],
        ['axioms', 'Probability axioms and properties'],
      ]],
      ['Conditional probability', [
        ['conditional', 'Conditional probability and multiplication'],
        ['bayes', 'Total probability and Bayes’ theorem'],
        ['independence', 'Independence and Bernoulli trials'],
      ]],
      ['Random variables', [
        ['random-variables', 'Random variables, pmfs and CDFs'],
        ['expectation', 'Expectation, moments and variance'],
        ['discrete-distributions', 'Discrete distributions'],
        ['continuous', 'Continuous random variables'],
        ['continuous-distributions', 'Continuous distributions'],
        ['transformations', 'Functions of continuous random variables'],
      ]],
      ['Joint distributions', [
        ['joint', 'Joint distributions and marginals'],
        ['joint-independence', 'Independence, sums and convolution'],
        ['joint-conditional', 'Conditional distributions and transformations'],
      ]],
      ['Expectation and limits', [
        ['covariance', 'Covariance, correlation and sums'],
        ['conditional-expectation', 'Conditional expectation and variance'],
        ['mgf', 'Moment generating functions'],
        ['joint-mgf', 'Joint moment generating functions'],
        ['limits', 'Markov, Chebyshev and the law of large numbers'],
        ['clt', 'Central limit theorem and approximations'],
      ]],
    ],
    demos: {
      'A scanner that flags scratched tiles': 'tileFlags',
      'Waiting for the next event': 'waitingTime',
      'Adding two fair dice': 'diceSum',
      'How often is the average far from one half?': 'coinAverage',
    },
  },
};
