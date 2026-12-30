export const math1013 = {
  title: 'MATH1013',
  subtitle: 'Calculus IB',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'calculus.svg',
    script: 'math1013.js',
    math: true,
    groups: [
      ['Proof and algebra', [
        ['logic', 'Logic and proof'],
        ['sets', 'Sets and inequalities'],
        ['induction', 'Induction and sums'],
      ]],
      ['Functions', [
        ['functions', 'Domains and graphs'],
        ['inverses', 'Symmetry and inverses'],
        ['elementary', 'Elementary functions'],
      ]],
      ['Limits and continuity', [
        ['sequences', 'Sequences'],
        ['limits', 'Function limits'],
        ['infinity', 'Infinity and asymptotes'],
        ['epsilon-delta', 'Rigorous limits'],
        ['continuity', 'Continuity and existence'],
      ]],
      ['Differentiation', [
        ['derivative', 'Secants and tangents'],
        ['rules', 'Differentiation rules'],
        ['chain', 'Chain rule and inverses'],
        ['higher', 'Higher derivatives'],
        ['newton', 'Approximation and roots'],
      ]],
      ['Applications of derivatives', [
        ['extrema', 'Critical points and extrema'],
        ['mvt', 'Mean value theorem'],
        ['lhopital', 'L’Hôpital’s rule'],
        ['growth', 'Growth and Stolz–Cesàro'],
        ['sketching', 'Sketching curves'],
        ['primitives', 'Antiderivatives'],
      ]],
    ],
    demos: {
      'Epsilon and delta for a function': 'tolerance',
      'From secants to a tangent': 'secant',
      'Newton iteration': 'newton',
      'Sketching from a sign chart': 'cubic',
    },
  },
};
