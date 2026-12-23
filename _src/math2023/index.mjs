export const math2023 = {
  title: 'MATH2023',
  subtitle: 'Multivariable Calculus',
  icon: 'sigma',
  course: {
    directory: new URL('./', import.meta.url),
    illustration: 'saddle.svg',
    script: 'math2023.js',
    math: true,
    attribution: 'Independent study notes for HKUST MATH2023, Fall 2025. Based on Multivariable Calculus — A Quick Review by Stupid-Benz and Bailan. The explanations, examples and diagrams have been reorganized and rewritten. Section and page numbers refer to the review.',
    groups: [
      ['Geometry and curves', [
        ['vectors', 'Vectors and products', '§1.1 · pp. 7–9'],
        ['lines', 'Lines and planes', '§1.2 · pp. 10–14'],
        ['quadrics', 'Quadric surfaces', '§1.3 and Chapter 2 · pp. 15–17'],
        ['motion', 'Vector functions', '§§2.1–2.2 · pp. 17–18'],
        ['length', 'Arc length and area', '§§2.3–2.4 · pp. 19–20'],
      ]],
      ['Differentiation', [
        ['limits', 'Level sets and limits', '§§3.1–3.3 · pp. 22–25'],
        ['partials', 'Partial derivatives', '§§3.4.1–3.4.2 · pp. 25–28'],
        ['chain', 'Jacobians and chain rule', '§§3.4.3, 3.10.1 · pp. 29, 36'],
        ['gradient', 'Directional derivatives', '§3.5 · pp. 30–31'],
        ['tangent', 'Tangent planes', '§§3.6, 3.10.3 · pp. 32–33, 38–39'],
        ['hessian', 'Hessians and extrema', '§§3.7, 3.10.2 · pp. 33–34, 37–38'],
        ['lagrange', 'Lagrange multipliers', '§§3.8–3.9 · pp. 34–35'],
        ['operators', 'Vector operators', '§3.10.4 · pp. 39–41'],
      ]],
      ['Multiple integrals', [
        ['double', 'Double integrals', '§§4.1–4.2 · pp. 43–47'],
        ['regions', 'Order of integration', '§4.3 · pp. 48–49'],
        ['polar', 'Polar coordinates', '§4.4 · pp. 49–51'],
        ['triple', 'Surface area and volume', '§§4.5–4.6 · pp. 51–53'],
        ['coordinates', 'Cylinders and spheres', '§§4.7–4.8 · pp. 53–55'],
      ]],
      ['Fields and circulation', [
        ['work', 'Work and line integrals', '§§5.1–5.2 · pp. 57–61'],
        ['potentials', 'Conservative fields', '§§5.3–5.4 · pp. 62–65'],
        ['green', 'Green’s theorem', '§5.5 · pp. 66–69'],
      ]],
      ['Surfaces and flux', [
        ['surfaces', 'Parametric surfaces', '§5.6 · pp. 70–71'],
        ['flux', 'Surface integrals', '§5.7 · pp. 71–74'],
        ['stokes', 'Stokes and divergence', '§§5.8–5.9 · pp. 75–76'],
      ]],
    ],
    demos: {
      'Slicing a saddle': 'saddle',
      'Measuring a directional derivative': 'direction',
      'Reversing the order of integration': 'slices',
      'Counting turns around a point': 'winding',
    },
  },
};
