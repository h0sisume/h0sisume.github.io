export const math1013 = {
  title: 'MATH1013',
  subtitle: 'Calculus IB',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'calculus.svg',
    script: 'math1013.js',
    math: true,
    attribution: 'Study notes based on MATH1013 Calculus IB, L01, Fall 2024. Sources include lecture notes 0–4 and supplementary notes A–D on the triangle inequality, the chain rule, L’Hôpital’s rule and the Stolz–Cesàro theorem.',
    groups: [
      ['Proof and algebra', [
        ['logic', 'Logic and proof', 'Note 0 · §§1–2'],
        ['sets', 'Sets and inequalities', 'Note 0 · §§2–3, 5'],
        ['induction', 'Induction and sums', 'Note 0 · §§4–5'],
      ]],
      ['Functions', [
        ['functions', 'Domains and graphs', 'Note 1 · §§1–2 · Supplement A, Triangle inequality'],
        ['inverses', 'Symmetry and inverses', 'Note 1 · §3'],
        ['elementary', 'Elementary functions', 'Note 1 · §4'],
      ]],
      ['Limits and continuity', [
        ['sequences', 'Sequences', 'Note 2 · §1'],
        ['limits', 'Function limits', 'Note 2 · §§2–3'],
        ['infinity', 'Infinity and asymptotes', 'Note 2 · §4'],
        ['epsilon-delta', 'Rigorous limits', 'Note 2 · §5'],
        ['continuity', 'Continuity and existence', 'Note 2 · §6'],
      ]],
      ['Differentiation', [
        ['derivative', 'Secants and tangents', 'Note 3 · §§1, 3'],
        ['rules', 'Differentiation rules', 'Note 3 · §2'],
        ['chain', 'Chain rule and inverses', 'Note 3 · §3 · Supplement B, Proof of the chain rule'],
        ['higher', 'Higher derivatives', 'Note 3 · §§3–4'],
        ['newton', 'Approximation and roots', 'Note 3 · §5'],
      ]],
      ['Applications of derivatives', [
        ['extrema', 'Critical points and extrema', 'Note 4 · §§1, 4'],
        ['mvt', 'Mean value theorem', 'Note 4 · §§1–3'],
        ['lhopital', 'L’Hôpital’s rule', 'Note 4 · §3 · Supplement C, Proof of L’Hôpital’s rule'],
        ['growth', 'Growth and Stolz–Cesàro', 'Note 4 · §3 · Supplement D, Limits of sequences'],
        ['sketching', 'Sketching curves', 'Note 4 · §4'],
        ['primitives', 'Antiderivatives', 'Note 4 · §5'],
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
